import { useLocation, useNavigate, useSearchParams } from 'react-router';
import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react';
import { IoMenu, IoCheckmark } from 'react-icons/io5';
import { useProducts } from '../context/UseProductContext';
import { isCatalogPath, readFilters, filtersToParams, genresOf, PLATAFORMAS_BARRA } from '../utils/catalogFilters';

function CatalogBar() {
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
    <div className='flex flex-wrap items-stretch justify-between border-t border-zinc-600'>
      <div className='flex flex-wrap'>
        {
          PLATAFORMAS_BARRA.map((p) => (
            <label key={p.value}
                   className={`flex items-center gap-2 px-5 py-2 border-r border-zinc-600 cursor-pointer select-none
                               hover:bg-zinc-600 ${filters.plataformas.includes(p.value) ? 'bg-zinc-600' : ''}`}
            >
              <input type='checkbox'
                     className='size-4 accent-yellow-500 cursor-pointer'
                     checked={filters.plataformas.includes(p.value)}
                     onChange={() => togglePlatform(p.value)}
              />
              {p.label}
            </label>
          ))
        }
      </div>
      <Menu>
        <MenuButton onClick={loadGenres}
                    className='flex items-center gap-3 px-5 py-2 border-l border-zinc-600 hover:bg-zinc-600 data-open:bg-zinc-600 focus:outline-none'>
          { filters.genero ? `Categoría: ${filters.genero}` : 'Categorías' }
          <IoMenu size={22} />
        </MenuButton>
        <MenuItems
          transition
          anchor='bottom end'
          className='w-56 max-h-80 overflow-y-auto origin-top-right rounded-xl border border-white/5 bg-zinc-800 p-1 text-sm/6 text-white
                     transition duration-100 ease-out [--anchor-gap:--spacing(1)] focus:outline-none data-closed:scale-95 data-closed:opacity-0 z-20'
        >
          <MenuItem>
            <button className='flex w-full items-center gap-2 rounded-lg px-3 py-1.5 data-focus:bg-white/10'
                    onClick={() => apply({ genero: '' })}>
              <IoCheckmark className={`size-4 ${filters.genero ? 'invisible' : ''}`} />
              Todas las categorías
            </button>
          </MenuItem>
          {
            genres.length > 0 && <div className='my-1 h-px bg-white/10' />
          }
          {
            genres.map((genre) => (
              <MenuItem key={genre}>
                <button className='flex w-full items-center gap-2 rounded-lg px-3 py-1.5 data-focus:bg-white/10'
                        onClick={() => apply({ genero: genre })}>
                  <IoCheckmark className={`size-4 ${filters.genero.toLowerCase() === genre.toLowerCase() ? '' : 'invisible'}`} />
                  {genre}
                </button>
              </MenuItem>
            ))
          }
        </MenuItems>
      </Menu>
    </div>
  )
}

export default CatalogBar
