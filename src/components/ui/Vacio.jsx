import Mapache from './Mapache';

// Pantalla sin contenido: qué pasa y qué se puede hacer
function Vacio({ animo = 'triste', titulo, texto, children }) {
    return (
        <div className='entra flex flex-col items-center gap-3 py-12 text-center'>
            <Mapache animo={animo} className='w-40' />
            <h1 className='text-2xl'>{titulo}</h1>
            {texto && <p className='max-w-prose text-suave'>{texto}</p>}
            {children}
        </div>
    );
}

export default Vacio;
