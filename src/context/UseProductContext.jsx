import { createContext, useContext } from "react";

export const ProductContext = createContext();

export const useProducts = () => {
    const context = useContext(ProductContext);
    if(!context)
        throw new Error('useProducts debe estar definido en un contexto');
    return context;
};
