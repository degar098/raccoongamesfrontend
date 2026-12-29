export const CATALOG_PATHS = ['/', '/getallproducts'];
export const isCatalogPath = (pathname) => CATALOG_PATHS.includes(pathname);

export const PLATAFORMAS_BARRA = [
    { value: 'xbox', label: 'Xbox', color: '#3db05c' },
    { value: 'playstation', label: 'PlayStation', color: '#1c6ea4' },
    { value: 'nintendo', label: 'Nintendo', color: '#e5484d' },
    { value: 'steam', label: 'Steam', color: '#8d94a8' },
];

const normalize = (text) => String(text ?? '').trim().toLowerCase().replace(/\s+/g, ' ');

export const readFilters = (searchParams) => ({
    q: searchParams.get('q') ?? '',
    plataformas: (searchParams.get('plataforma') ?? '').split(',').filter(Boolean),
    genero: searchParams.get('genero') ?? '',
});

export const filtersToParams = ({ q, plataformas, genero }) => {
    const params = new URLSearchParams();
    if (q?.trim()) params.set('q', q.trim());
    if (plataformas?.length) params.set('plataforma', plataformas.join(','));
    if (genero) params.set('genero', genero);
    return params;
};

export const hasFilters = (filters) =>
    !!(filters.q.trim() || filters.plataformas.length || filters.genero);

export const applyFilters = (products, { q, plataformas, genero }) => {
    const text = normalize(q);
    return products.filter((p) =>
        (!text || normalize(p.titulo).includes(text)) &&
        (plataformas.length === 0 || plataformas.includes(p.plataforma)) &&
        (!genero || normalize(p.genero) === normalize(genero))
    );
};

export const genresOf = (products) => {
    const found = new Map();
    for (const p of products) {
        const key = normalize(p.genero);
        if (key && !found.has(key)) found.set(key, p.genero.trim());
    }
    return [...found.values()].sort((a, b) => a.localeCompare(b, 'es'));
};

export const groupGames = (products, maxAvailable) => {
    const games = new Map();

    const better = (a, b) => {
        if (!a) return b;
        const aAvailable = maxAvailable(a) > 0, bAvailable = maxAvailable(b) > 0;
        if (aAvailable !== bAvailable) return aAvailable ? a : b;
        return b.precio < a.precio ? b : a;
    };

    for (const p of products) {
        const key = normalize(p.titulo) + '|' + p.plataforma;
        if (!games.has(key)) {
            games.set(key, {
                key,
                titulo: p.titulo.trim(),
                plataforma: p.plataforma,
                genero: p.genero,
                variantes: { nuevo: null, seminuevo: null, digital: null },
            });
        }
        const game = games.get(key);
        const slot = p.formato === 'digital' ? 'digital' : (p.condicion === 'seminuevo' ? 'seminuevo' : 'nuevo');
        game.variantes[slot] = better(game.variantes[slot], p);
    }

    const result = [...games.values()];
    for (const game of result) {
        const { nuevo, seminuevo, digital } = game.variantes;
        game.imagen = (nuevo ?? seminuevo ?? digital).imagen;
    }
    return result.sort((a, b) => a.titulo.localeCompare(b.titulo, 'es'));
};
