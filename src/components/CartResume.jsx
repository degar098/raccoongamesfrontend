import { useProducts } from '../context/UseProductContext';
import { useIdioma } from '../i18n/IdiomaContext';
import Totales from './Totales';
import Icono from './ui/Icono';

function CartResume() {
    const { cart, updateStepOrder } = useProducts();
    const { t, precio } = useIdioma();
    return (
        <section className='pixel entra bg-panel p-5 sm:p-7'>
            <h1 className='text-3xl font-bold'>{t.compra.resumen}</h1>
            <ul className='my-4 flex flex-col gap-2'>
                {cart.map((product) => (
                    <li key={product._id} className='flex justify-between gap-4'>
                        <span><span className='font-pixel'>{product.toSell} ×</span> {product.titulo}</span>
                        <span className='shrink-0 tabular-nums'>{precio(product.toSell * product.precio)}</span>
                    </li>
                ))}
            </ul>
            <Totales />
            <div className='mt-5 flex justify-end'>
                <button type='button' className='boton boton-principal' onClick={() => updateStepOrder(2)}>
                    {t.compra.irPago} <Icono nombre='derecha' />
                </button>
            </div>
        </section>
    )
}

export default CartResume;
