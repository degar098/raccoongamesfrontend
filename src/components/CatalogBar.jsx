import { useLocation, useNavigate, useSearchParams } from 'react-router';
import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react';
import { useIdioma } from '../i18n/IdiomaContext';
import { claseMenu, claseOpcion } from './menu';
import Icono from './ui/Icono';
import { useProducts } from '../context/UseProductContext';
import { isCatalogPath, readFilters, filtersToParams, genresOf, PLATAFORMAS_BARRA } from '../utils/catalogFilters';

function CatalogBar() {
  const { t } = useIdioma();
  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { products, getAllProducts } = useProducts();
  const onCatalog = isCatalogPath(location.pathname);
  const filters = onCatalog ? readFilters(searchParams) : { q: '', plataformas: [], genero: '' };
  const genres = genresOf(products);

  const apply = (changes) => {
    const params = filtersToParams({ ...filters, ...changes });
    if (onCatalog) setSearchParams(params, { replace: true });
    else navigate('/getallproducts?' + params.toString());
  };

  const togglePlatform = (value) => {
    const plataformas = filters.plataformas.includes(value)
      ? filters.plataformas.filter((p) => p !== value)
      : [...filters.plataformas, value];
    apply({ plataformas });
  };

  const loadGenres = () => {
    if (products.length === 0) getAllProducts();
  };

  return (
    <div className='flex flex-wrap items-stretch justify-between border-t-3 border-linea sm:px-[calc(var(--margen)-1.25rem)]'>
      <div className='grid grow grid-cols-2 sm:flex sm:grow-0'>
        {
          PLATAFORMAS_BARRA.map((p) => {
            const activa = filters.plataformas.includes(p.value);
            return (
              <button key={p.value}
                      type='button'
                      aria-pressed={activa}
                      onClick={() => togglePlatform(p.value)}
                      className={`flex items-center gap-2.5 px-4 py-1.5 font-pixel sm:py-2 text-xl hover:bg-panel2 sm:px-5 ${activa ? 'bg-panel2' : ''}`}
              >
                <span className='pixel flex size-3.5 items-center justify-center' style={{ background: p.color }}>
                  { activa && <Icono nombre='palomita' size={12} className='text-white' /> }
                </span>
                {p.label}
              </button>
            )
          })
        }
      </div>

      <Menu>
        <MenuButton onClick={loadGenres}
                    className='flex items-center gap-2.5 px-4 py-1.5 font-pixel sm:py-2 text-xl hover:bg-panel2 data-open:bg-panel2 sm:px-5'>
          { filters.genero ? t.catalogo.categoria(filters.genero) : t.catalogo.categorias }
          <Icono nombre='abajo' size={14} />
        </MenuButton>
        <MenuItems transition anchor='bottom end' className={claseMenu}>
          {
            // El primero, vacío, es "todas"
            ['', ...genres].map((genre) => {
              const elegido = filters.genero.toLowerCase() === genre.toLowerCase();
              return (
                <MenuItem key={genre}>
                  <button className={claseOpcion} aria-current={elegido} onClick={() => apply({ genero: genre })}>
                    <Icono nombre='palomita' size={16} className={elegido ? '' : 'invisible'} />
                    { genre || t.catalogo.todas }
                  </button>
                </MenuItem>
              )
            })
          }
        </MenuItems>
      </Menu>
    </div>
  )
}

export default CatalogBar
