import { crear, texto } from './lienzo';

// El tendero: el mismo mapache de Asistente Mapache, con gorra y mandil. 32 x 31 pixeles.
export const MAPACHE_ANCHO = 32;
export const MAPACHE_ALTO = 31;

export const PALETA = {
    k: '#1b1b1f', g: '#8d94a8', d: '#6b7288', w: '#f3f1ec', m: '#3b4056', p: '#d8a0a4', n: '#14161f',
    r: '#e5484d', y: '#f6c445', Y: '#ffe68f', o: '#c9962a', a: '#2d3557', A: '#4a5378', b: '#6cc6ff',
    v: '#3db05c', c: '#7cc4f8'
};

// Solo la mitad izquierda de la cabeza, la otra es el espejo
const CABEZA = [
    '..kkk.......', '.kgggk......', '.kgpggkkkkkk', '.kgppggggggd', '.kgpgggggggd', '..kggggggggd',
    '..kggwwwwggd', '.kggwwwwwwgd', '.kgwwmmmmwgd', 'kggmmmmmmmwd', 'kgmmmmmmmmww', 'kwmmmmmmmwww',
    'kwwmmmmmwwww', '.kwwwwwwwwnn', '.kkwwwwwwwwn', '..kkwwwwwwww', '...kkkwwwwww', '.....kkkkkkk'
];
const GORRA = [
    '.......kkkkkkkkkk.......', '.....kkyyyyyyyyyykk.....', '....kyyYYyyyyyyyyyyk....', '....kyyYyyykkyyyyyok....',
    '....kyyyyykwwkyyyyok....', '...kkkkkkkkkkkkkkkkkk...', '...kooooooooooooooook...', '...kkkkkkkkkkkkkkkkkk...'
];
const CUERPO = [
    '..kkgggggkaaaaaa', '.kgggggggkaaaaaa', '.kggkgggkaaaaaaa', '.kggkgggkaaaaayy', '.kmmkgggkaaaaayo',
    '.kmmkgggkaaaaayy', '.kkkkkkkkkkkkkkk'
];
const espejo = (filas) => filas.map((mitad) => mitad + [...mitad].reverse().join(''));
const OJOS = {
    abiertos: [['www', 'wnn', 'wnn'], ['www', 'nnw', 'nnw']],
    concentrados: [['...', 'wnn', 'wnn'], ['...', 'nnw', 'nnw']],
    tristes: [['...', 'wnn', '.nn'], ['...', 'nnw', 'nn.']],
    felices: [['.w.', 'w.w', '...'], ['.w.', 'w.w', '...']],
    cerrados: [['...', 'w.w', '.w.'], ['...', 'w.w', '.w.']]
};

const ANIMOS = {
    normal: { ojos: 'abiertos', boca: ['..nn..', 'n.nn.n', '.n..n.'] },
    feliz: { ojos: 'felices', boca: ['.nnnn.', 'nrrrrn', '.nrrn.'], confeti: true },
    triste: { ojos: 'tristes', boca: ['..nn..', '.nnnn.', 'n....n'], lagrima: true },
    dormido: { ojos: 'cerrados', boca: ['..nn..', '..nn..', '......'], zzz: true },
    jugando: { ojos: 'concentrados', boca: ['..nn..', '..nn..', '.nnn..'], control: true }
};

const X = 4;
const Y = 6;

export function dibujarMapache(animo = 'normal') {
    const a = ANIMOS[animo];
    const l = crear(MAPACHE_ANCHO, MAPACHE_ALTO);
    texto(l, 0, 24, espejo(CUERPO), PALETA);
    const cabeza = espejo(CABEZA);
    texto(l, X, Y, cabeza, PALETA);
    texto(l, X, 2, GORRA, PALETA);
    // Las orejas otra vez, encima de la gorra. Tapadas parecía que traía casco.
    texto(l, X, Y, cabeza.slice(0, 5).map((f) => f.slice(0, 5) + '.'.repeat(14) + f.slice(19)), PALETA);
    texto(l, X + 5, Y + 9, OJOS[a.ojos][0], PALETA);
    texto(l, X + 16, Y + 9, OJOS[a.ojos][1], PALETA);
    texto(l, X + 9, Y + 14, a.boca, PALETA);
    if (a.lagrima) texto(l, X + 5, Y + 12, ['c', 'c', 'c'], PALETA);
    if (a.zzz) {
        texto(l, 28, 9, ['bbb', '.b.', 'bbb'], PALETA);
        texto(l, 28, 3, ['bbbb', '..b.', '.b..', 'bbbb'], PALETA);
    }
    if (a.confeti)
        [[1, 6, 'y'], [2, 12, 'b'], [0, 17, 'r'], [3, 2, 'v'], [29, 4, 'r'], [31, 10, 'y'], [29, 14, 'v'], [30, 19, 'b'], [15, 0, 'b'], [21, 0, 'r']]
            .forEach(([x, y, c]) => texto(l, x, y, [c], PALETA));
    if (a.control)
        texto(l, 7, 23, [
            '..kkkkkkkkkkkkkk..', '.kwwwwwwwwwwwwwwk.', 'kwwkwwwwwwwwwrwwwk', 'kwkkkwwkkwkkwwbwwk', 'kwwkwwwwwwwwywwwwk',
            'kwwwwwwwwwwwwwwwwk', '.kwwkkkkkkkkkkwwk.', '..kk..........kk..'
        ], PALETA);
    return l;
}
