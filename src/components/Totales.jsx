import { useProducts } from '../context/UseProductContext';
import { useIdioma } from '../i18n/IdiomaContext';

function Totales() {
    const { getTotalProducts, calculateSubTotal, calculateIva, calculateTotal } = useProducts();
    const { t, precio } = useIdioma();
    return (
        <dl className='grid grid-cols-[minmax(0,1fr)_auto] gap-x-6 gap-y-1.5 hyphens-auto border-t-3 border-linea-suave pt-4'>
            <dt>{t.carrito.productos}</dt><dd className='text-right tabular-nums'>{getTotalProducts}</dd>
            <dt>{t.carrito.subtotal}</dt><dd className='text-right tabular-nums'>{precio(calculateSubTotal)}</dd>
            <dt>{t.carrito.iva}</dt><dd className='text-right tabular-nums'>{precio(calculateIva)}</dd>
            <dt className='font-pixel text-2xl font-bold'>{t.carrito.total}</dt>
            <dd className='text-right font-pixel text-2xl font-bold'>{precio(calculateTotal)}</dd>
        </dl>
    );
}

export default Totales;
