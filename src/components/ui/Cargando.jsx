import { useIdioma } from '../../i18n/IdiomaContext';
import Mapache from './Mapache';

function Cargando({ texto }) {
    const { t } = useIdioma();
    return (
        <div role='status' className='flex flex-col items-center gap-3 py-16'>
            <Mapache animo='jugando' className='w-36' />
            <p className='font-pixel text-xl'>{texto ?? t.comun.cargando}</p>
        </div>
    );
}

export default Cargando;
