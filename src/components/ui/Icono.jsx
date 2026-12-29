import { ICONOS } from '../../pixel/iconos';

// Cada ícono en un solo path por tono. Decorativo: el nombre va en el texto o el aria-label.
const PATHS = Object.fromEntries(Object.entries(ICONOS).map(([nombre, filas]) => {
    const path = (letra) => filas
        .flatMap((fila, y) => [...fila.matchAll(new RegExp(`${letra}+`, 'g'))].map((m) => `M${m.index} ${y}h${m[0].length}v1h-${m[0].length}z`))
        .join('');
    return [nombre, { fuerte: path('#'), claro: path('o') }];
}));

function Icono({ nombre, size = 20, className = '' }) {
    const { fuerte, claro } = PATHS[nombre];
    return (
        <svg viewBox='0 0 12 12' width={size} height={size} shapeRendering='crispEdges' fill='currentColor'
             aria-hidden='true' className={`shrink-0 ${className}`}>
            <path d={claro} opacity={0.35} />
            <path d={fuerte} />
        </svg>
    );
}

export default Icono;
