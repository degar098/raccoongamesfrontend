import { circulo, crear, rect, texto } from './lienzo';

// La tienda por dentro, 176 x 62. Se pinta de atrás hacia adelante, lo último queda encima.
export const TIENDA_ANCHO = 176;
export const TIENDA_ALTO = 62;

const LUZ = {
    dia: { pared: '#f3dfb4', franja: '#ecd4a2', zoclo: '#c79b62', piso: '#b9855a', junta: '#a5734b', cielo: '#8fd3f7', edificio: '#a9c6d8', ventanas: '#d5e6ee', fondo: '#7a5236', cartel: '#8d6a3a', letra: '#fff1c4' },
    noche: { pared: '#232842', franja: '#2a3050', zoclo: '#141624', piso: '#3a2f4a', junta: '#30273e', cielo: '#0f1224', edificio: '#1c2136', ventanas: '#f6c445', fondo: '#33263a', cartel: '#141624', letra: '#ff6fae' }
};

const K = '#1b1b1f';
const CAJAS = ['#e5484d', '#1c6ea4', '#3db05c', '#f6c445', '#7a5296', '#e08a3c', '#6cc6ff', '#d6457f'];
export const VENTANA = { x: 7, y: 9, ancho: 34, alto: 24 };
export const PANTALLA = { x: 53, y: 20, ancho: 14, alto: 11 };
export const MAPACHE = { x: 82, y: 16 };

function ventana(l, luz, noche) {
    rect(l, 5, 7, 38, 28, K);
    rect(l, 6, 8, 36, 26, '#8d5c3f');
    rect(l, VENTANA.x, VENTANA.y, VENTANA.ancho, VENTANA.alto, luz.cielo);
    // edificios de enfrente
    [[7, 9, 13], [16, 7, 9], [23, 10, 15], [33, 8, 11]].forEach(([x, ancho, alto], n) => {
        rect(l, x, 33 - alto, ancho, alto, luz.edificio);
        for (let y = 35 - alto; y < 32; y += 3)
            for (let i = x + 1; i < x + ancho - 1; i += 3)
                if (!noche || (i * 3 + y + n) % 4 === 0) rect(l, i, y, 1, 1, luz.ventanas);
    });
    rect(l, 4, 34, 40, 2, '#6e4631');
}

function arcade(l) {
    rect(l, 49, 9, 22, 46, K);
    rect(l, 50, 10, 20, 44, '#2d3557');
    rect(l, 50, 10, 2, 44, '#4a5378');
    rect(l, 51, 11, 18, 6, '#e5484d');
    // marquesina: tres monedas
    [54, 59, 64].forEach((x) => { rect(l, x, 12, 3, 4, '#f6c445'); rect(l, x + 1, 13, 1, 2, '#c9962a'); });
    rect(l, 52, 19, 16, 13, K);
    rect(l, PANTALLA.x, PANTALLA.y, PANTALLA.ancho, PANTALLA.alto, '#0b1020');
    rect(l, 49, 34, 22, 5, K);
    rect(l, 50, 35, 20, 3, '#4a5378');
    rect(l, 54, 32, 1, 4, '#d5d8e4');
    rect(l, 53, 31, 3, 2, '#e5484d');
    [[60, '#f6c445'], [63, '#3db05c'], [66, '#6cc6ff']].forEach(([x, c]) => rect(l, x, 35, 2, 2, c));
    rect(l, 56, 43, 8, 8, K);
    rect(l, 57, 44, 6, 6, '#4a5378');
    rect(l, 59, 46, 2, 2, '#f6c445');
}

function estante(l, luz) {
    rect(l, 124, 5, 49, 46, K);
    rect(l, 125, 6, 47, 44, luz.fondo);
    [19, 33, 47].forEach((base, fila) => {
        let x = 127;
        let i = fila * 4;
        while (x < 168) {
            const frente = i % 5 === 1;
            const ancho = frente ? 8 : 3;
            if (x + ancho > 171) break;
            const color = CAJAS[(i * 3 + fila) % CAJAS.length];
            // unas cajas van de lomo y otras de frente, con una portada mínima
            if (i % 11 !== 9) {
                rect(l, x, base - 11, ancho, 11, color);
                if (frente) {
                    rect(l, x + 1, base - 9, 6, 7, CAJAS[(i + 2) % CAJAS.length]);
                    rect(l, x + 2, base - 5, 4, 2, '#fffdf7');
                    rect(l, x, base - 11, 8, 1, '#fffdf7');
                } else rect(l, x + 1, base - 9, 1, 4, '#fffdf7');
            }
            x += ancho + 1;
            i++;
        }
        rect(l, 124, base, 49, 2, '#8d5c3f');
        rect(l, 124, base + 2, 49, 1, '#6e4631');
    });
}

function mostrador(l) {
    rect(l, 74, 43, 48, 1, K);
    rect(l, 73, 44, 50, 2, '#e0a869');
    rect(l, 73, 46, 50, 1, K);
    rect(l, 75, 47, 46, 10, '#a5673f');
    for (let x = 75; x < 121; x += 8) rect(l, x, 47, 1, 10, '#8a5232');
    rect(l, 94, 49, 9, 6, '#6e4631');
    circulo(l, 98, 52, 2, '#f6c445');
    // caja registradora
    rect(l, 111, 35, 10, 9, K);
    rect(l, 112, 36, 8, 3, '#93e2a4');
    rect(l, 112, 40, 8, 3, '#a9afc7');
    [113, 115, 117].forEach((x) => rect(l, x, 41, 1, 1, K));
    // cartucho y consola portátil a la venta
    rect(l, 75, 38, 7, 6, K);
    rect(l, 76, 39, 5, 3, '#93e2a4');
    rect(l, 76, 42, 1, 1, '#e5484d');
    rect(l, 80, 42, 1, 1, '#f6c445');
}

function cartel(l, luz) {
    rect(l, 78, 2, 38, 13, K);
    rect(l, 79, 3, 36, 11, luz.cartel);
    // GAMES
    texto(l, 81, 6, [
        '.xx...x..x...x.xxx..xxx', 'x....x.x.xx.xx.x...x...', 'x.xx.xxx.x.x.x.xx...xx.', 'x..x.x.x.x...x.x......x', '.xxx.x.x.x...x.xxx.xxx.'
    ].map((f) => f.padEnd(23, '.')), { x: luz.letra });
    texto(l, 107, 6, ['.x.x.', 'xxxxx', 'xxxxx', '.xxx.', '..x..'], { x: luz.letra });
}

// Va aparte porque el mapache se mueve entre el fondo y el mostrador
export function dibujarMostrador() {
    const l = crear(TIENDA_ANCHO, TIENDA_ALTO);
    mostrador(l);
    return l;
}

export function dibujarTienda(momento) {
    const luz = LUZ[momento];
    const l = crear(TIENDA_ANCHO, TIENDA_ALTO);
    rect(l, 0, 0, TIENDA_ANCHO, 51, luz.pared);
    for (let x = 0; x < TIENDA_ANCHO; x += 8) rect(l, x, 0, 4, 51, luz.franja);
    rect(l, 0, 49, TIENDA_ANCHO, 3, luz.zoclo);
    rect(l, 0, 52, TIENDA_ANCHO, 10, luz.piso);
    for (let x = 4; x < TIENDA_ANCHO; x += 16) rect(l, x, 52, 1, 5, luz.junta);
    for (let x = 12; x < TIENDA_ANCHO; x += 16) rect(l, x, 57, 1, 5, luz.junta);
    rect(l, 0, 56, TIENDA_ANCHO, 1, luz.junta);
    ventana(l, luz, momento === 'noche');
    estante(l, luz);
    cartel(l, luz);
    arcade(l);

    // maceta
    rect(l, 25, 47, 8, 8, K);
    rect(l, 26, 48, 6, 6, '#c96f4a');
    circulo(l, 28, 43, 4, '#23793d');
    circulo(l, 27, 41, 2, '#3db05c');
    return l;
}

// Solo lo que cambia de noche, para no dibujar todo dos veces
export function diferenciaNoche() {
    const dia = dibujarTienda('dia');
    return dibujarTienda('noche').map((fila, y) => fila.map((c, x) => (c === dia[y][x] ? null : c)));
}

export const PARPADOS = [{ x: MAPACHE.x + 9, y: MAPACHE.y + 15 }, { x: MAPACHE.x + 20, y: MAPACHE.y + 15 }];
