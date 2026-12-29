import { useState } from 'react';
import { Link } from 'react-router';
import { useProducts } from '../context/UseProductContext';
import { useIdioma } from '../i18n/IdiomaContext';
import ConfirmModal from './ConfirmModal';
import Description from './Description';
import Plataforma from './Plataforma';
import Icono from './ui/Icono';

// Tarjeta del inventario, solo para el administrador
function ProductCard({ product }) {
    const { deleteProduct } = useProducts();
    const { t, precio } = useIdioma();
    const [borrando, setBorrando] = useState(false);
    const isDigital = product.formato === 'digital';
    const unidades = isDigital ? (product.disponibles ?? 0) : product.stock;

    return (
        <article className='pixel flex gap-4 bg-panel p-4'>
            <img src={product.imagen} alt='' className='h-32 w-24 shrink-0 bg-panel2 object-contain' loading='lazy' />
            <div className='flex min-w-0 grow flex-col'>
                <h2 className='text-xl leading-tight font-semibold wrap-anywhere'>{product.titulo}</h2>
                <div className='mt-2 flex flex-wrap gap-1.5'>
                    <Plataforma valor={product.plataforma} />
                    <span className='etiqueta'>{t.producto.formatos[product.formato]}</span>
                    { !isDigital && <span className='etiqueta'>{t.producto.condiciones[product.condicion]}</span> }
                    <span className='etiqueta'>{product.genero}</span>
                </div>
                <Description text={product.descripcion} className='mt-2' />
                {
                    product.condicion === 'seminuevo' && product.estadoDescripcion && (
                        <p className='mt-1 text-sm text-suave'>{t.catalogo.estado(product.estadoDescripcion)}</p>
                    )
                }
                <div className='mt-auto flex flex-wrap items-end justify-between gap-2 pt-3'>
                    <div>
                        <p className='font-pixel text-xl font-bold'>{precio(product.precio)}</p>
                        <p className={`text-sm ${unidades < 1 ? 'font-semibold text-rojo' : 'text-suave'}`}>
                            { isDigital ? t.producto.codigos(unidades) : t.producto.stock(unidades) }
                        </p>
                    </div>
                    <div className='flex'>
                        {
                            isDigital && (
                                <Link to={`/products/${product._id}/codes`} className='boton boton-icono boton-principal'
                                      title={t.producto.verCodigos(product.titulo)} aria-label={t.producto.verCodigos(product.titulo)}>
                                    <Icono nombre='llave' />
                                </Link>
                            )
                        }
                        <Link to={`/products/${product._id}`} className='boton boton-icono'
                              title={t.producto.editar(product.titulo)} aria-label={t.producto.editar(product.titulo)}>
                            <Icono nombre='lapiz' />
                        </Link>
                        <button type='button' className='boton boton-icono' onClick={() => setBorrando(true)}
                                title={t.producto.eliminar(product.titulo)} aria-label={t.producto.eliminar(product.titulo)}>
                            <Icono nombre='basura' className='text-rojo' />
                        </button>
                    </div>
                </div>
            </div>
            <ConfirmModal
                danger
                isOpen={borrando}
                onClose={() => setBorrando(false)}
                onConfirm={() => { setBorrando(false); deleteProduct(product._id); }}
                title={t.producto.eliminarTitulo}
                text={t.producto.eliminarTexto(product.titulo)}
                btnAccept={t.comun.eliminar}
            />
        </article>
    )
}

export default ProductCard;
