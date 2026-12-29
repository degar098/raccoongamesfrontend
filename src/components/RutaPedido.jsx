import { useIdioma } from '../i18n/IdiomaContext';
import { orderPath } from '../utils/orderOptions';
import Icono from './ui/Icono';

const ICONO = { pendiente: 'reloj', procesando: 'engrane', enviado: 'camion', entregado: 'caja', completado: 'llave' };

// En qué va el pedido: los pasos que ya pasó van en amarillo
function RutaPedido({ order }) {
    const { t } = useIdioma();
    if (order.estatus === 'cancelado')
        return (
            <p className='flex items-center gap-2 font-pixel text-xl text-rojo'>
                <Icono nombre='cerrar' /> {t.pedidos.estatus.cancelado}
            </p>
        );

    const pasos = orderPath(order);
    const actual = pasos.indexOf(order.estatus);
    return (
        <ol className='relative grid' style={{ gridTemplateColumns: `repeat(${pasos.length}, 1fr)` }}>
            <li aria-hidden='true' className='absolute top-4 h-1.5 bg-linea-suave' style={{ insetInline: `${50 / pasos.length}%` }}>
                <div className='h-full bg-amarillo' style={{ width: `${(actual / (pasos.length - 1)) * 100}%` }} />
            </li>
            {pasos.map((paso, i) => (
                <li key={paso} aria-current={i === actual ? 'step' : undefined}
                    className={`relative flex flex-col items-center gap-2 text-center text-sm ${i === actual ? 'font-semibold' : 'text-suave'}`}>
                    <span className={`pixel flex size-9 items-center justify-center ${i <= actual ? 'bg-amarillo text-sobre-amarillo' : 'bg-panel'}`}>
                        <Icono nombre={ICONO[paso]} size={22} />
                    </span>
                    {t.pedidos.estatus[paso]}
                </li>
            ))}
        </ol>
    );
}

export default RutaPedido;
