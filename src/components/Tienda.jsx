import { useIdioma } from '../i18n/IdiomaContext';
import { tramos } from '../pixel/lienzo';
import { dibujarMapache, PALETA } from '../pixel/mapache';
import {
    diferenciaNoche, dibujarMostrador, dibujarTienda, MAPACHE, PANTALLA, PARPADOS, TIENDA_ALTO, TIENDA_ANCHO, TIENDA_LADO, VENTANA
} from '../pixel/tienda';
import { Pixeles } from './ui/Mapache';

// Fuera del componente: son más de 20 mil pixeles y no cambian
const DIA = tramos(dibujarTienda('dia'));
const NOCHE = tramos(diferenciaNoche());
const MOSTRADOR = tramos(dibujarMostrador());
const TENDERO = Object.fromEntries(['normal', 'feliz', 'triste'].map((animo) => [animo, tramos(dibujarMapache(animo))]));

const INVASOR = 'M1 0h1v1h-1zM4 0h1v1h-1zM1 1h4v1h-4zM0 2h1v1h-1zM2 2h2v1h-2zM5 2h1v1h-1zM0 3h6v1h-6zM1 4h1v1h-1zM4 4h1v1h-1z';

// Día o noche según el modo de la página, solo con la clase .dark (ver index.css).
// El centro siempre queda a la vista; si la pantalla es más ancha se ven también los lados.
function Tienda({ animo = 'normal', className = '' }) {
    const { t } = useIdioma();
    return (
        <svg viewBox={`${-TIENDA_LADO} 0 ${TIENDA_ANCHO + TIENDA_LADO * 2} ${TIENDA_ALTO}`} preserveAspectRatio='xMidYMid slice'
             shapeRendering='crispEdges' role='img' aria-label={t.escena} className={className}>
            <defs>
                <clipPath id='ventana'><rect x={VENTANA.x} y={VENTANA.y} width={VENTANA.ancho} height={11} /></clipPath>
                <clipPath id='pantalla'><rect {...{ x: PANTALLA.x, y: PANTALLA.y, width: PANTALLA.ancho, height: PANTALLA.alto }} /></clipPath>
            </defs>

            <g transform={`translate(${-TIENDA_LADO})`}>
                <Pixeles tramos={DIA} />
                <g className='solo-noche'><g className='anochece'><Pixeles tramos={NOCHE} /></g></g>
            </g>

            {/* Lo que se ve por la ventana, arriba de los edificios */}
            <g clipPath='url(#ventana)'>
                <g className='solo-dia'>
                    <path className='astro' d='M14 10h3v1h1v3h-1v1h-3v-1h-1v-3h1z' fill='#ffd34d' />
                    <g className='nube' fill='#fff'>
                        <path d='M10 17h7v2h-7zM12 16h3v1h-3z' /><path d='M30 12h6v2h-6zM31 11h3v1h-3z' />
                    </g>
                </g>
                <g className='solo-noche'>
                    {[[10, 12], [20, 11], [26, 15], [35, 11], [38, 17]].map(([x, y], i) => (
                        <rect key={x} className='estrella' style={{ animationDelay: `${i * -0.8}s` }}
                              x={x} y={y} width={1} height={1} fill='#dfe8ff' />
                    ))}
                    <path className='astro' d='M29 10h3v1h1v3h-1v1h-3v-1h-1v-3h1z' fill='#f6e9b8' />
                </g>
            </g>

            {/* La máquina siempre está en modo demostración */}
            <g clipPath='url(#pantalla)'>
                <g className='invasor'>
                    <path d={INVASOR} transform='translate(54 21)' fill='#93e2a4' />
                    <rect className='disparo' x={57} y={29} width={1} height={1} fill='#ffe68f' />
                    <path d='M55 30h5v1h-5zM57 29h1v1h-1z' fill='#6cc6ff' />
                </g>
            </g>

            {/* Halo del letrero y de la pantalla, solo de noche */}
            <g className='solo-noche'>
                <rect x={76} y={0} width={42} height={17} fill='#ff6fae' opacity={0.14} />
                <rect x={51} y={18} width={18} height={15} fill='#6cc6ff' opacity={0.12} />
                <rect className='neon' x={80} y={5} width={34} height={7} fill='#141624' />
            </g>

            <g transform={`translate(${MAPACHE.x} ${MAPACHE.y})`}>
                <g className={animo === 'feliz' ? 'brinca' : ''}><Pixeles tramos={TENDERO[animo]} /></g>
            </g>
            {
                animo === 'normal' && (
                    <g className='parpados'>
                        {PARPADOS.map(({ x, y }) => (
                            <g key={x}>
                                <rect x={x} y={y} width={3} height={3} fill={PALETA.m} />
                                <rect x={x} y={y + 1} width={3} height={1} fill={PALETA.w} />
                            </g>
                        ))}
                    </g>
                )
            }
            <Pixeles tramos={MOSTRADOR} />
        </svg>
    );
}

export default Tienda;
