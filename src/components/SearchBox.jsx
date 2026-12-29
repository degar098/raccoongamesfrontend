import { useEffect, useState } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router';
import { useIdioma } from '../i18n/IdiomaContext';
import Icono from './ui/Icono';
import { isCatalogPath, readFilters, filtersToParams } from '../utils/catalogFilters';

function SearchBox() {
  const { t } = useIdioma();
  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const onCatalog = isCatalogPath(location.pathname);
  const filters = readFilters(searchParams);
  const [text, setText] = useState(onCatalog ? filters.q : '');

  useEffect(() => {
    if (onCatalog) setText(filters.q);
  }, [filters.q, onCatalog]);

  const apply = (value) => {
    const params = filtersToParams({ ...filters, q: value });
    if (onCatalog) setSearchParams(params, { replace: true });
    else navigate('/getallproducts?' + params.toString());
  };

  const handleChange = (e) => {
    setText(e.target.value);
    if (onCatalog) apply(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    apply(text);
  };

  const clear = () => {
    setText('');
    if (onCatalog) apply('');
  };

  return (
    <form onSubmit={handleSubmit} role='search'
          className='pixel order-last mx-0.75 flex w-full min-w-0 items-center bg-fondo md:order-none md:w-auto md:max-w-xl md:flex-1'>
      <button type='submit' aria-label={t.nav.buscar} className='p-2.5 text-suave hover:text-tinta'>
        <Icono nombre='buscar' />
      </button>
      <input type='search'
             value={text}
             onChange={handleChange}
             placeholder={t.nav.buscar}
             aria-label={t.nav.buscar}
             maxLength={60}
             className='min-w-0 flex-1 bg-transparent py-2 pr-2 placeholder:text-suave focus:outline-none
                        [&::-webkit-search-cancel-button]:hidden'
      />
      {
        text && (
          <button type='button' aria-label={t.nav.borrarBusqueda} onClick={clear} className='p-2.5 text-suave hover:text-tinta'>
            <Icono nombre='cerrar' size={16} />
          </button>
        )
      }
    </form>
  )
}

export default SearchBox
