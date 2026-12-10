import { useState } from 'react';
import { useNavigate } from 'react-router';
import { toast } from 'react-toastify';
import { IoCartOutline } from 'react-icons/io5';
import { useAuth } from '../context/UseAuthContext';
import { useProducts } from '../context/UseProductContext';
import { PLATAFORMAS, labelOf, formatPrice, maxAvailable } from '../utils/productOptions';
import Description from './Description';

const VARIANTES = [
  { key: 'nuevo', label: 'Físico nuevo' },
  { key: 'seminuevo', label: 'Físico seminuevo' },
  { key: 'digital', label: 'Digital' },
];


function GameCard({ game }) {
  const { addToCart } = useProducts();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [selected, setSelected] = useState(null);

  const options = VARIANTES
    .map((v) => ({ ...v, product: game.variantes[v.key] }))
    .filter((v) => v.product && maxAvailable(v.product) > 0);

  const current = options.find((v) => v.key === selected) ?? options[0];

  const { nuevo, seminuevo, digital } = game.variantes;
  const description = (current?.product ?? nuevo ?? seminuevo ?? digital)?.descripcion;

  const handleAdd = () => {
    if (!current) return;
    if (!isAuthenticated) {
      toast.info('Inicia sesión para agregar productos al carrito');
      navigate('/login');
      return;
    }
    addToCart(current.product);
  };

  return (
    <article className='bg-zinc-800 rounded-sm overflow-hidden flex flex-col'>
      <div className='relative bg-zinc-900 flex justify-center p-3'>
        <img src={game.imagen}
             alt={game.titulo}
             className='h-56 w-full object-contain'
             loading='lazy'
        />
        <span className='absolute top-2 right-2 bg-sky-700 text-xs px-2 py-1 rounded-full'>
          {labelOf(PLATAFORMAS, game.plataforma)}
        </span>
      </div>
      <div className='px-3 pt-2'>
        <h2 className='font-bold leading-tight'>{game.titulo}</h2>
        <p className='text-xs text-zinc-400'>{game.genero}</p>
        <Description text={description} className='mt-2' />
      </div>
      <div className='mx-3 mb-3 mt-3 flex flex-col gap-2 grow justify-end'>
        {
          options.length > 1 && (
            <select value={current.key}
                    onChange={(e) => setSelected(e.target.value)}
                    aria-label={`Opción de ${game.titulo} (${labelOf(PLATAFORMAS, game.plataforma)})`}
                    className='w-full bg-zinc-700 text-white text-sm px-2 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500'
            >
              {
                options.map((v) => (
                  <option key={v.key} value={v.key}>
                    {v.label} · {formatPrice(v.product.precio)}
                  </option>
                ))
              }
            </select>
          )
        }
        {
          options.length === 1 && (
            <p className='text-sm text-zinc-300'>
              {current.label} · <span className='font-semibold text-white'>{formatPrice(current.product.precio)}</span>
            </p>
          )
        }
        {
          current && (
            <p className='text-xs text-zinc-400'>
              Disponibles: {maxAvailable(current.product)}
              { current.key === 'seminuevo' && current.product.estadoDescripcion &&
                  ` · Estado: ${current.product.estadoDescripcion}` }
            </p>
          )
        }
        <button type='button'
                onClick={handleAdd}
                disabled={!current}
                aria-label={`Agregar ${game.titulo} (${labelOf(PLATAFORMAS, game.plataforma)}) al carrito`}
                className='flex items-center justify-center gap-2 w-full bg-yellow-500 hover:bg-yellow-600 text-zinc-900 font-semibold py-2 rounded-md
                           disabled:bg-zinc-700 disabled:text-zinc-500 disabled:cursor-not-allowed'
        >
          <IoCartOutline size={20} />
          { current ? 'Agregar al carrito' : 'Agotado' }
        </button>
      </div>
    </article>
  )
}

export default GameCard
