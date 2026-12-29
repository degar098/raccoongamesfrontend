// Botones de filtro: solo uno activo a la vez
function Opciones({ opciones, valor, onCambiar, etiqueta }) {
    return (
        <div role='group' aria-label={etiqueta} className='flex flex-wrap gap-1.5'>
            {opciones.map((o) => (
                <button key={o.value}
                        type='button'
                        aria-pressed={valor === o.value}
                        onClick={() => onCambiar(o.value)}
                        className={`boton text-lg ${valor === o.value ? 'boton-principal' : ''}`}
                >
                    {o.label}
                </button>
            ))}
        </div>
    );
}

export default Opciones;
