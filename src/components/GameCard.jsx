import { useState } from 'react';
import { useNavigate } from 'react-router';
import { toast } from 'react-toastify';
import { useAuth } from '../context/UseAuthContext';
import { useProducts } from '../context/UseProductContext';
import { useIdioma } from '../i18n/IdiomaContext';
import { lanzarMoneda } from '../utils/moneda';
import { maxAvailable } from '../utils/productOptions';
import Description from './Description';
import Plataforma from './Plataforma';
import Icono from './ui/Icono';

const VARIANTES = ['nuevo', 'seminuevo', 'digital'];

function GameCard({ game, onAgregar }) {
  const { addToCart } = useProducts();
  const { isAuthenticated } = useAuth();
  const { t, precio } = useIdioma();
  const navigate = useNavigate();
  const [selected, setSelected] = useState(null);

  const options = VARIANTES
    .map((key) => ({ key, product: game.variantes[key] }))
    .filter((v) => v.product && maxAvailable(v.product) > 0);
  const current = options.find((v) => v.key === selected) ?? options[0];

  const { nuevo, seminuevo, digital } = game.variantes;
  const product = current?.product ?? nuevo ?? seminuevo ?? digital;

  const handleAdd = (e) => {
    if (!isAuthenticated) {
      toast.info(t.catalogo.iniciaSesion);
      navigate('/login');
      return;
    }
    if (addToCart(current.product)) {
      lanzarMoneda(e.currentTarget);
      onAgregar?.();
    }
  };

  return (
    <article className='pixel group flex flex-col bg-panel'>
      <div className='relative flex justify-center overflow-hidden border-b-3 border-linea bg-panel2 p-4'>
        <img src={game.imagen}
             alt=''
             className={`h-52 w-full object-contain transition-transform duration-200 ease-[steps(3)] group-hover:-translate-y-1.5 ${current ? '' : 'opacity-50 grayscale'}`}
             loading='lazy'
        />
        <Plataforma valor={game.plataforma} className='absolute top-2 left-2 bg-panel!' />
      </div>
      <div className='flex grow flex-col p-4'>
        <h2 className='text-xl leading-tight font-semibold'>{game.titulo}</h2>
        <p className='text-sm text-suave'>{game.genero}</p>
        <Description text={product?.descripcion} className='mt-2' />

        <div className='mt-auto pt-4'>
          {
            options.length > 1 ? (
              <select value={current.key}
                      onChange={(e) => setSelected(e.target.value)}
                      aria-label={t.catalogo.opcion(game.titulo)}
                      className='campo mb-3 text-sm'
              >
                { options.map((v) => <option key={v.key} value={v.key}>{t.catalogo[v.key]}</option>) }
              </select>
            ) : current && (
              <p className='mb-1 text-sm'>{t.catalogo[current.key]}</p>
            )
          }
          <p className='font-pixel text-2xl font-bold'>{precio(product.precio)}</p>
          <p className='mb-3 min-h-5 text-sm text-suave'>
            { current && t.catalogo.disponibles(maxAvailable(current.product)) }
            { current?.key === 'seminuevo' && current.product.estadoDescripcion &&
                <span className='block'>{t.catalogo.estado(current.product.estadoDescripcion)}</span> }
          </p>
          <button type='button'
                  onClick={handleAdd}
                  disabled={!current}
                  aria-label={current ? t.catalogo.agregarJuego(game.titulo) : undefined}
                  className='boton boton-principal w-[calc(100%-6px)]'
          >
            { current && <Icono nombre='carrito' /> }
            { current ? t.catalogo.agregar : t.catalogo.agotado }
          </button>
        </div>
      </div>
    </article>
  )
}

export default GameCard
