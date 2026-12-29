import { PLATAFORMAS_BARRA } from '../utils/catalogFilters';

function Plataforma({ valor, className = '' }) {
    const plataforma = PLATAFORMAS_BARRA.find((p) => p.value === valor);
    return (
        <span className={`etiqueta ${className}`}>
            <span className='size-2.5' style={{ background: plataforma?.color }} />
            {plataforma?.label ?? valor}
        </span>
    );
}

export default Plataforma;
