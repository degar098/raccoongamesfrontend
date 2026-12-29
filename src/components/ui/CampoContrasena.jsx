import { useState } from 'react';
import { useIdioma } from '../../i18n/IdiomaContext';
import Campo from './Campo';
import Icono from './Icono';

function CampoContrasena(props) {
    const { t } = useIdioma();
    const [visible, setVisible] = useState(false);
    return (
        <Campo
            {...props}
            type={visible ? 'text' : 'password'}
            extra={
                <button type='button'
                        onClick={() => setVisible(!visible)}
                        aria-label={visible ? t.cuenta.ocultar : t.cuenta.mostrar}
                        className='absolute inset-y-0 right-1 px-3 text-suave hover:text-tinta'
                >
                    <Icono nombre={visible ? 'ojo' : 'ojoCerrado'} size={24} />
                </button>
            }
        />
    );
}

export default CampoContrasena;
