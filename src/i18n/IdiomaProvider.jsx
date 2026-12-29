import { useEffect, useMemo, useState } from 'react';
import { IdiomaContext } from './IdiomaContext';
import { esIdioma, IDIOMAS, TEXTOS } from './idiomas';

const CLAVE = 'raccoongames-idioma';

// Primero el que haya elegido, luego el del navegador si lo tenemos, y si no, español
function idiomaInicial() {
    try {
        const guardado = localStorage.getItem(CLAVE);
        if (esIdioma(guardado)) return guardado;
    } catch {
        // localStorage bloqueado
    }
    return navigator.languages.map((l) => l.split('-')[0]).find(esIdioma) ?? 'es';
}

export default function IdiomaProvider({ children }) {
    const [idioma, setIdioma] = useState(idiomaInicial);

    useEffect(() => {
        document.documentElement.lang = IDIOMAS.find((i) => i.codigo === idioma).etiqueta;
    }, [idioma]);

    const valor = useMemo(() => {
        const { etiqueta } = IDIOMAS.find((i) => i.codigo === idioma);
        // Los precios siempre son en pesos, solo cambia cómo se escriben
        const moneda = new Intl.NumberFormat(etiqueta, { style: 'currency', currency: 'MXN' });
        const fecha = new Intl.DateTimeFormat(etiqueta, { dateStyle: 'long' });
        const fechaHora = new Intl.DateTimeFormat(etiqueta, { dateStyle: 'medium', timeStyle: 'short' });
        return {
            idioma,
            t: TEXTOS[idioma],
            precio: (cantidad) => moneda.format(Number(cantidad)),
            fecha: (valor) => fecha.format(new Date(valor)),
            fechaHora: (valor) => fechaHora.format(new Date(valor)),
            cambiarIdioma: (nuevo) => {
                setIdioma(nuevo);
                try {
                    localStorage.setItem(CLAVE, nuevo);
                } catch {
                    // se queda hasta recargar
                }
            }
        };
    }, [idioma]);

    return <IdiomaContext.Provider value={valor}>{children}</IdiomaContext.Provider>;
}
