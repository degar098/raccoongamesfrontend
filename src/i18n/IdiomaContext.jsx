import { createContext, useContext } from 'react';

export const IdiomaContext = createContext();

export const useIdioma = () => {
    const contexto = useContext(IdiomaContext);
    if (!contexto) throw new Error('useIdioma debe estar definido en un contexto');
    return contexto;
};
