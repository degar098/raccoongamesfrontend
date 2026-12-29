import { useEffect, useMemo, useState } from 'react';
import { TemaContext } from './UseTemaContext';

const CLAVE = 'raccoongames-tema';
const sistema = window.matchMedia('(prefers-color-scheme: dark)');

function leerTema() {
    try {
        return localStorage.getItem(CLAVE);
    } catch {
        return null;
    }
}

// Sigue al sistema hasta que la persona elige uno
export function TemaProvider({ children }) {
    const [elegido, setElegido] = useState(leerTema);
    const [sistemaOscuro, setSistemaOscuro] = useState(sistema.matches);
    const oscuro = elegido ? elegido === 'oscuro' : sistemaOscuro;

    useEffect(() => {
        const cambio = (e) => setSistemaOscuro(e.matches);
        sistema.addEventListener('change', cambio);
        return () => sistema.removeEventListener('change', cambio);
    }, []);

    useEffect(() => {
        document.documentElement.classList.toggle('dark', oscuro);
    }, [oscuro]);

    const valor = useMemo(() => ({
        oscuro,
        cambiarTema: () => {
            const nuevo = oscuro ? 'claro' : 'oscuro';
            setElegido(nuevo);
            try {
                localStorage.setItem(CLAVE, nuevo);
            } catch {
                // se queda hasta recargar
            }
        }
    }), [oscuro]);

    return <TemaContext.Provider value={valor}>{children}</TemaContext.Provider>;
}
