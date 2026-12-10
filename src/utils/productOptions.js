export const PLATAFORMAS = [
    { value: 'steam', label: 'Steam' },
    { value: 'playstation', label: 'PlayStation' },
    { value: 'xbox', label: 'Xbox' },
    { value: 'nintendo', label: 'Nintendo' },
];

export const FORMATOS = [
    { value: 'fisico', label: 'Físico' },
    { value: 'digital', label: 'Digital (código)' },
];

export const CONDICIONES = [
    { value: 'nuevo', label: 'Nuevo' },
    { value: 'seminuevo', label: 'Seminuevo' },
];

export const labelOf = (options, value) =>
    options.find((option) => option.value === value)?.label ?? value;

export const formatPrice = (precio) =>
    Number(precio).toLocaleString('es-MX', { style: 'currency', currency: 'MXN' });

export const maxAvailable = (product) =>
    product.formato === 'digital' ? (product.disponibles ?? 0) : product.stock;
