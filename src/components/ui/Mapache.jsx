import { tramos } from '../../pixel/lienzo';
import { dibujarMapache, MAPACHE_ALTO, MAPACHE_ANCHO } from '../../pixel/mapache';

const ANIMOS = Object.fromEntries(
    ['normal', 'feliz', 'triste', 'dormido', 'jugando'].map((animo) => [animo, tramos(dibujarMapache(animo))])
);

export const Pixeles = ({ tramos: lista }) => lista.map((p) => (
    <rect key={`${p.x}-${p.y}`} x={p.x} y={p.y} width={p.ancho} height={1} fill={p.color} />
));

// Siempre acompaña a un texto, así que los lectores de pantalla se lo saltan
function Mapache({ animo = 'normal', className = '' }) {
    return (
        <svg viewBox={`0 0 ${MAPACHE_ANCHO} ${MAPACHE_ALTO}`} shapeRendering='crispEdges' aria-hidden='true'
             className={`${animo === 'feliz' ? 'brinca' : 'respira'} ${className}`}>
            <Pixeles tramos={ANIMOS[animo]} />
        </svg>
    );
}

export default Mapache;
