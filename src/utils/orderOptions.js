export const ESTATUS = [
    { value: 'pendiente', label: 'Pendiente' },
    { value: 'procesando', label: 'Procesando' },
    { value: 'enviado', label: 'Enviado' },
    { value: 'entregado', label: 'Entregado' },
    { value: 'completado', label: 'Completado' },
    { value: 'cancelado', label: 'Cancelado' },
];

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
