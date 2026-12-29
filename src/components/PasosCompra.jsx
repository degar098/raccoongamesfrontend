import { useIdioma } from '../i18n/IdiomaContext';
import Icono from './ui/Icono';
import Mapache from './ui/Mapache';

// Los pasos como mapa de niveles: el mapache camina hasta donde vas
function PasosCompra({ pasos, actual }) {
    const { t } = useIdioma();
    const ultimo = pasos.length - 1;
    const posicion = Math.min(actual - 1, ultimo);
    const avance = `${(posicion / ultimo) * 100}%`;
    // Media columna de cada lado, para que el camino vaya de centro a centro
    const margen = `${50 / pasos.length}%`;
    return (
        <div className='mb-8'>
            <p className='sr-only' role='status'>{t.compra.paso(posicion + 1, pasos.length, pasos[posicion])}</p>
            <div aria-hidden='true' className='relative h-20' style={{ marginInline: margen }}>
                <div className='absolute bottom-0 -translate-x-1/2 transition-[left] duration-700 ease-[steps(10)]' style={{ left: avance }}>
                    <Mapache animo={posicion === ultimo ? 'feliz' : 'normal'} className='w-20' />
                </div>
            </div>
            <ol aria-hidden='true' className='relative grid' style={{ gridTemplateColumns: `repeat(${pasos.length}, 1fr)` }}>
                <div className='absolute top-3 h-1.5 bg-linea-suave' style={{ insetInline: margen }}>
                    <div className='h-full bg-amarillo transition-[width] duration-700 ease-[steps(10)]' style={{ width: avance }} />
                </div>
                {pasos.map((paso, i) => (
                    <li key={paso} className='relative flex flex-col items-center gap-2 text-center'>
                        <span className={`pixel flex size-7 items-center justify-center font-pixel ${i <= posicion ? 'bg-amarillo text-sobre-amarillo' : 'bg-panel text-suave'}`}>
                            { i < posicion ? <Icono nombre='palomita' size={16} /> : i + 1 }
                        </span>
                        <span className={`font-pixel ${i <= posicion ? '' : 'text-suave'}`}>{paso}</span>
                    </li>
                ))}
            </ol>
        </div>
    );
}

export default PasosCompra;
