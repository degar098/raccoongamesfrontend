import { Link } from 'react-router';

// corta: en celular solo la cara, para que el encabezado quepa en una línea
function Marca({ to = '/', corta = false }) {
    return (
        <Link to={to} className='flex items-center gap-2 font-pixel text-2xl font-bold'>
            <img src='/favicon.svg' alt='' className='size-10' />
            <span className={corta ? 'max-sm:sr-only' : ''}>RaccoonGames</span>
        </Link>
    );
}

export default Marca;
