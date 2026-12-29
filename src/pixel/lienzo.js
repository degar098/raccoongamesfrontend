// Utilidades para dibujar con pixeles: un lienzo es una matriz de colores (null = transparente).
export const crear = (ancho, alto) => Array.from({ length: alto }, () => Array(ancho).fill(null));

export function rect(lienzo, x, y, ancho, alto, color) {
    for (let j = Math.max(0, y); j < Math.min(lienzo.length, y + alto); j++)
        for (let i = Math.max(0, x); i < Math.min(lienzo[0].length, x + ancho); i++)
            lienzo[j][i] = color;
}

export function circulo(lienzo, cx, cy, r, color) {
    for (let y = -r; y <= r; y++)
        for (let x = -r; x <= r; x++)
            if (x * x + y * y <= r * r + r * 0.6) rect(lienzo, cx + x, cy + y, 1, 1, color);
}

// Copia un lienzo sobre otro, recorrido dx pixeles
export function pegar(destino, origen, dx) {
    origen.forEach((fila, y) => fila.forEach((c, x) => { if (c) rect(destino, x + dx, y, 1, 1, c); }));
}

// Cada letra de las filas es un color de la paleta. El punto es transparente.
export function texto(lienzo, x0, y0, filas, paleta) {
    filas.forEach((fila, y) =>
        [...fila].forEach((letra, x) => {
            if (letra !== '.') rect(lienzo, x0 + x, y0 + y, 1, 1, paleta[letra]);
        })
    );
}

// Junta los pixeles seguidos del mismo color en un solo rectángulo, para no llenar el DOM
export function tramos(lienzo) {
    const lista = [];
    lienzo.forEach((fila, y) => {
        let x = 0;
        while (x < fila.length) {
            let fin = x + 1;
            while (fin < fila.length && fila[fin] === fila[x]) fin++;
            if (fila[x]) lista.push({ x, y, ancho: fin - x, color: fila[x] });
            x = fin;
        }
    });
    return lista;
}
