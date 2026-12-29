import { createContext, useContext } from 'react';

export const TemaContext = createContext();

export const useTema = () => {
    const contexto = useContext(TemaContext);
    if (!contexto) throw new Error('useTema debe estar definido en un contexto');
    return contexto;
};
