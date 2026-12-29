import { Link, useNavigate } from 'react-router';
import { useProducts } from '../context/UseProductContext';
import { useIdioma } from '../i18n/IdiomaContext';
import { maxAvailable } from '../utils/productOptions';
import Plataforma from './Plataforma';
import Totales from './Totales';
import Icono from './ui/Icono';
import Vacio from './ui/Vacio';

function Cart() {
    const { cart, incProduct, decProduct, removeProduct, updateStepOrder } = useProducts();
    const { t, precio } = useIdioma();
    const navigate = useNavigate();

    if (cart.length === 0)
        return (
            <Vacio titulo={t.carrito.vacio} texto={t.carrito.vacioTexto} animo='dormido'>
                <Link to='/getallproducts' className='boton boton-principal'>{t.carrito.irTienda}</Link>
            </Vacio>
        );

    const handleProcess = () => {
        updateStepOrder(1);
        navigate('/sale');
    };

    return (
        <div className='grid items-start gap-7 lg:grid-cols-[minmax(0,1fr)_24rem]'>
            <section className='pixel bg-panel p-5 sm:p-7'>
                <h1 className='text-3xl font-bold'>{t.carrito.titulo}</h1>
                <ul className='mt-4 divide-y-3 divide-linea-suave'>
                    {cart.map((product) => (
                        <li key={product._id} className='flex flex-wrap items-center gap-x-4 gap-y-2 py-4'>
                            <img src={product.imagen} alt='' className='h-20 w-16 bg-panel2 object-contain' />
                            <div className='min-w-0 flex-1 basis-40'>
                                <h2 className='text-lg leading-tight'>{product.titulo}</h2>
                                <div className='mt-1 flex flex-wrap gap-1.5'>
                                    <Plataforma valor={product.plataforma} />
                                    <span className='etiqueta'>
                                        { product.formato === 'digital' ? t.catalogo.digital : t.catalogo[product.condicion] }
                                    </span>
                                </div>
                            </div>
                            <div className='flex items-center'>
                                <button type='button' className='boton boton-icono' aria-label={t.carrito.menos(product.titulo)}
                                        onClick={() => decProduct(product._id)}>
                                    <Icono nombre='menos' size={14} />
                                </button>
                                <span className='w-9 text-center font-pixel text-xl'>{product.toSell}</span>
                                <button type='button' className='boton boton-icono' aria-label={t.carrito.mas(product.titulo)}
                                        disabled={product.toSell >= maxAvailable(product)}
                                        onClick={() => incProduct(product._id)}>
                                    <Icono nombre='mas' size={14} />
                                </button>
                            </div>
                            <span className='ml-auto text-right sm:w-28 font-pixel text-xl'>{precio(product.toSell * product.precio)}</span>
                            <button type='button' className='p-2 text-suave hover:text-rojo' aria-label={t.carrito.quitar(product.titulo)}
                                    onClick={() => removeProduct(product._id)}>
                                <Icono nombre='basura' />
                            </button>
                        </li>
                    ))}
                </ul>
            </section>
            <section className='pixel bg-panel p-5 sm:p-7'>
                <Totales />
                <div className='mt-5'>
                    <button type='button' className='boton boton-principal w-[calc(100%-6px)] text-2xl' onClick={handleProcess}>
                        {t.carrito.pagar} <Icono nombre='derecha' />
                    </button>
                </div>
            </section>
        </div>
    )
}

export default Cart;
