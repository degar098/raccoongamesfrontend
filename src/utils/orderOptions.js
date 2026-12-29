export const ESTATUS = ['pendiente', 'procesando', 'enviado', 'entregado', 'completado', 'cancelado'];

export const FINALES = ['entregado', 'completado', 'cancelado'];

export const orderHasPhysical = (order) =>
    (order?.items ?? []).some((item) => item.producto_id?.formato === 'fisico');

export const allowedStatus = (order) => {
    if (!order || FINALES.includes(order.estatus)) return [];
    if (order.estado_pago !== 'pagado') return ['cancelado'];
    if (!orderHasPhysical(order)) return [];
    const steps = order.direccion_envio
        ? ['procesando', 'enviado', 'entregado']
        : ['procesando', 'entregado'];
    return steps.slice(steps.indexOf(order.estatus) + 1);
};

// Camino que sigue un pedido, para dibujarlo. Depende de si se envía, se recoge o es digital.
export const orderPath = (order) => {
    if (!orderHasPhysical(order)) return ['pendiente', 'completado'];
    return order.direccion_envio
        ? ['pendiente', 'procesando', 'enviado', 'entregado']
        : ['pendiente', 'procesando', 'entregado'];
};
