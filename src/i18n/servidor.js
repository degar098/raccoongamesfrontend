// La API contesta en español. Aquí se relaciona cada mensaje con su llave de i18n.
const MENSAJES = {
    'Datos de acceso incorrectos': 'datosIncorrectos',
    'El correo electrónico ya está registrado': 'correoRegistrado',
    'La contraseña actual es incorrecta': 'contrasenaActual',
    'Demasiadas peticiones, intente más tarde': 'muchasPeticiones',
    'Acceso denegado': 'sinSesion',
    'Token no válido': 'sinSesion',
    'No autorizado': 'sinSesion',
    'Acceso restringido a administradores': 'soloAdmin',
    'Uno o más productos no existen': 'productoNoExiste',
    'Producto no encontrado': 'productoNoExiste',
    'No se puede eliminar un producto que ya tiene pedidos': 'productoConPedidos',
    'Los juegos de Steam solo pueden ser digitales': 'steamDigital',
    'Pedido no encontrado': 'pedidoNoExiste',
    'El pedido cambió mientras se actualizaba, intenta de nuevo': 'pedidoCambio',
    'El pedido ya terminó y no se puede modificar': 'pedidoTerminado',
    'No se puede cancelar un pedido pagado': 'pedidoPagado',
    'Solo se pueden cancelar pedidos pendientes': 'soloPendientes',
    'No se puede eliminar un código vendido': 'codigoVendido',
    'El tamaño del archivo excede el límite permitido de 5MB.': 'imagenGrande',
    'Formato de imagen no permitido. Solo se permiten archivos JPG, JPEG, PNG y WEBP.': 'imagenFormato'
};

// Los que llevan el nombre del juego entre comillas
const CON_TITULO = [
    [/^No hay stock suficiente de "(.+)"$/, 'sinExistencias'],
    [/^(?:Ya no hay códigos disponibles|No hay códigos suficientes) de "(.+)"$/, 'sinCodigos']
];

function traducirMensaje(mensaje, { t, idioma }) {
    const llave = MENSAJES[mensaje];
    if (llave) return t.servidor[llave] ?? t.validacion[llave];
    for (const [patron, conTitulo] of CON_TITULO) {
        const encontrado = mensaje.match(patron);
        if (encontrado) return t.servidor[conTitulo](encontrado[1]);
    }
    // Uno que no conocemos: en español se muestra tal cual, en otro idioma no se entendería
    return idioma === 'es' ? mensaje : t.comun.servidor;
}

// Convierte un error de axios en la lista de mensajes que se le muestra a la persona
export function mensajesDeError(error, i18n) {
    const mensaje = error.response?.data?.message;
    if (!mensaje) return [i18n.t.comun.servidor];
    return [...new Set([mensaje].flat().map((m) => traducirMensaje(String(m), i18n)))];
}
