import { useEffect, useState } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router';
import { IoSearch, IoClose } from 'react-icons/io5';
import { isCatalogPath, readFilters, filtersToParams } from '../utils/catalogFilters';

function SearchBox() {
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
          className='order-last w-full md:order-none md:w-auto md:flex-1 min-w-0 max-w-xl flex items-center bg-zinc-800 rounded-md border border-zinc-600 focus-within:border-zinc-400'>
      <button type='submit' aria-label='Buscar' className='p-2 text-zinc-300 hover:text-white'>
        <IoSearch size={20} />
      </button>
      <input type='search'
             value={text}
             onChange={handleChange}
             placeholder='Buscar juegos'
             aria-label='Buscar juegos'
             maxLength={60}
             className='flex-1 min-w-0 bg-transparent py-2 pr-2 text-white placeholder:text-zinc-400 focus:outline-none
                        [&::-webkit-search-cancel-button]:hidden'
      />
      {
        text && (
          <button type='button' aria-label='Borrar búsqueda' onClick={clear} className='p-2 text-zinc-400 hover:text-white'>
            <IoClose size={18} />
          </button>
        )
      }
    </form>
  )
}

export default SearchBox
