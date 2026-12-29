// Revisa que todos los idiomas tengan los mismos textos que el español.
import { TEXTOS } from '../src/i18n/idiomas.js';

// "carrito.maximo(2)": la ruta, y cuántos datos recibe si es función
function rutas(valor, ruta = '') {
    if (typeof valor === 'function') return [`${ruta}(${valor.length})`];
    if (typeof valor === 'object')
        return Object.entries(valor).flatMap(([llave, v]) => rutas(v, ruta ? `${ruta}.${llave}` : llave));
    return valor.trim() === '' ? [`${ruta} vacío`] : [ruta];
}

const base = rutas(TEXTOS.es);
let fallas = 0;
for (const [codigo, textos] of Object.entries(TEXTOS)) {
    const propias = rutas(textos);
    const faltan = base.filter((r) => !propias.includes(r));
    const sobran = propias.filter((r) => !base.includes(r));
    fallas += faltan.length + sobran.length;
    console.log(`${codigo}: ${propias.length} textos`);
    for (const r of faltan) console.log(`  falta ${r}`);
    for (const r of sobran) console.log(`  sobra ${r}`);
}
process.exit(fallas > 0 ? 1 : 0);
