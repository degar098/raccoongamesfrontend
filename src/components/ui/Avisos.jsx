import Icono from './Icono';

function Avisos({ mensajes }) {
    if (mensajes.length === 0) return null;
    return (
        <div role='alert' className='pixel entra mx-0.75 mb-5 bg-panel p-3 text-rojo'>
            {mensajes.map((mensaje) => (
                <p key={mensaje} className='flex items-start gap-2'>
                    <Icono nombre='alerta' className='mt-0.5' /> {mensaje}
                </p>
            ))}
        </div>
    );
}

export default Avisos;
