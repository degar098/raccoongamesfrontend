export const PLATAFORMAS = [
    { value: 'steam', label: 'Steam' },
    { value: 'playstation', label: 'PlayStation' },
    { value: 'xbox', label: 'Xbox' },
    { value: 'nintendo', label: 'Nintendo' },
];

// Los nombres de formatos y condiciones están en i18n
export const FORMATOS = ['fisico', 'digital'];

export const CONDICIONES = ['nuevo', 'seminuevo'];

export const maxAvailable = (product) =>
    product.formato === 'digital' ? (product.disponibles ?? 0) : product.stock;
