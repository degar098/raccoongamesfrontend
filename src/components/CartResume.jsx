import { useProducts } from '../context/UseProductContext';
import { useIdioma } from '../i18n/IdiomaContext';
import Totales from './Totales';
import Icono from './ui/Icono';

// lateral: la versión angosta que acompaña a los pasos de pago y envío
function CartResume({ lateral = false }) {
    const { cart, updateStepOrder } = useProducts();
    const { t, precio } = useIdioma();
    const Titulo = lateral ? 'h2' : 'h1';
    return (
        <section className={`pixel entra bg-panel p-5 sm:p-7 ${lateral ? '' : 'gap-x-12 lg:grid lg:grid-cols-[minmax(0,1fr)_24rem]'}`}>
            <div>
                <Titulo className={lateral ? 'text-2xl' : 'text-3xl font-bold'}>{lateral ? t.compra.pasos[0] : t.compra.resumen}</Titulo>
                <ul className='my-4 flex flex-col gap-2'>
                    {cart.map((product) => (
                        <li key={product._id} className='flex justify-between gap-4'>
                            <span><span className='font-pixel'>{product.toSell} ×</span> {product.titulo}</span>
                            <span className='shrink-0 tabular-nums'>{precio(product.toSell * product.precio)}</span>
                        </li>
                    ))}
                </ul>
            </div>
            <div>
                <Totales className={`border-t-3 border-linea-suave pt-4 ${lateral ? '' : 'lg:border-0 lg:pt-0'}`} />
                {
                    !lateral && (
                        <button type='button' className='boton boton-principal mt-5 w-[calc(100%-6px)]' onClick={() => updateStepOrder(2)}>
                            {t.compra.irPago} <Icono nombre='derecha' />
                        </button>
                    )
                }
            </div>
        </section>
    )
}

export default CartResume;
