import { useId } from 'react';
import { useIdioma } from '../../i18n/IdiomaContext';

// Los esquemas de Zod regresan llaves de t.validacion. Si traen dato va después de "::"
function textoDeError(error, t) {
    if (!error?.message) return null;
    const [llave, dato] = error.message.split('::');
    const texto = t.validacion[llave] ?? t.validacion.requerido;
    return typeof texto === 'function' ? texto(dato) : texto;
}

// Etiqueta, control y error juntos. children recibe los atributos que los conectan.
export function Grupo({ etiqueta, error, ayuda, children, className = '' }) {
    const { t } = useIdioma();
    const id = useId();
    const mensaje = textoDeError(error, t);
    return (
        <div className={`mb-4 ${className}`}>
            <label htmlFor={id} className='mb-1 block font-medium'>{etiqueta}</label>
            {children({ id, 'aria-invalid': !!error, 'aria-describedby': mensaje || ayuda ? `${id}-nota` : undefined })}
            {
                (mensaje || ayuda) && (
                    <p id={`${id}-nota`} className={`mt-1.5 text-sm ${mensaje ? 'text-rojo' : 'text-suave'}`}>
                        {mensaje ?? ayuda}
                    </p>
                )
            }
        </div>
    );
}

function Campo({ etiqueta, error, ayuda, className, extra, ...props }) {
    return (
        <Grupo etiqueta={etiqueta} error={error} ayuda={ayuda} className={className}>
            {(atributos) => (
                <div className='relative'>
                    <input {...atributos} {...props} className={`campo ${extra ? 'pr-12' : ''}`} />
                    {extra}
                </div>
            )}
        </Grupo>
    );
}

export default Campo;
