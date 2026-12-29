import { useState, useEffect, useMemo } from "react";
import { ProductContext } from "./UseProductContext";
import { getProductsRequest,
        getAllProductsRequest,
        createProductRequest,
        deleteProductRequest,
        getProductRequest,
        updateProductRequestNoUpdateImage,
        updateProductRequest
        } from "../api/products";
import { toast } from "react-toastify";
import { maxAvailable } from "../utils/productOptions";
import { useIdioma } from "../i18n/IdiomaContext";
import { mensajesDeError } from "../i18n/servidor";

const IVA = 0.16;
const round2 = (value) => Math.round(value * 100) / 100;

export const ProductsProvider = ({children}) => {
    const i18n = useIdioma();
    const { t } = i18n;
    const [products, setProducts] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [errors, setErrors] = useState([]);
    const [cart, setCart] = useState([]);
    const [address, setAddress] = useState({});
    const [payment, setPayment] = useState({});
    const [stepOrder, setStepOrder] = useState(1);

    const getProducts = async () => {
        try{
            const res = await getProductsRequest();
            setProducts(res.data);
        }catch(error){
            setErrors(mensajesDeError(error, i18n));
        }finally{
            setIsLoading(false);
        }
    };

    const getAllProducts = async () => {
        try{
            const res = await getAllProductsRequest();
            setProducts(res.data);
        }catch(error){
            setErrors(mensajesDeError(error, i18n));
        }finally{
            setIsLoading(false);
        }
    };

    const createProduct = async (product) => {
        try{
            await createProductRequest(product);
            return true;
        }catch(error){
            setErrors(mensajesDeError(error, i18n));
            return false;
        }
    };

    const deleteProduct = async (id) => {
        try{
            await deleteProductRequest(id);
            await getProducts();
            toast.success(t.producto.borrado);
            return true;
        }catch(error){
            // Aviso flotante: el botón puede estar lejos del inicio de la página
            toast.error(mensajesDeError(error, i18n).join(' '));
            return false;
        }
    };

    const getProductById = async (id) => {
        try{
            const res = await getProductRequest(id);
            return res.data;
        }catch(error){
            setErrors(mensajesDeError(error, i18n));
        }
    };

    const updateProductNoUpdateImage = async (id, product) => {
        try{
            await updateProductRequestNoUpdateImage(id, product);
            return true;
        }catch(error){
            setErrors(mensajesDeError(error, i18n));
            return false;
        }
    };

    const updateProduct = async (id, product) => {
        try{
            await updateProductRequest(id, product);
            return true;
        }catch(error){
            setErrors(mensajesDeError(error, i18n));
            return false;
        }
    };


    const clearCart = () => {
        setCart([]);
    };

    // incProduct y addToCart regresan si se pudo agregar
    const incProduct = (idItem) => {
        const item = cart.find((product) => product._id === idItem);
        if(!item) return false;
        const max = maxAvailable(item);
        if(item.toSell >= max){
            toast.warn(t.carrito.maximo(max, item.titulo));
            return false;
        }
        setCart((prevCart) =>
            prevCart.map((cartItem) =>
                cartItem._id === idItem
                    ? { ...cartItem, toSell: cartItem.toSell + 1 }
                    : cartItem
            )
        );
        return true;
    };

    const removeProduct = (idItem) => {
        setCart((prevCart) => prevCart.filter((product) => product._id !== idItem));
        toast.info(t.carrito.quitado);
    };

    const decProduct = (idItem) => {
        const item = cart.find((product) => product._id === idItem);
        if(!item) return;
        if(item.toSell === 1){
            removeProduct(idItem);
            return;
        }
        setCart((prevCart) =>
            prevCart.map((cartItem) =>
                cartItem._id === idItem
                    ? { ...cartItem, toSell: cartItem.toSell - 1 }
                    : cartItem
            )
        );
    };

    const addToCart = (product) => {
        if(cart.some((productCart) => productCart._id === product._id))
            return incProduct(product._id);
        if(maxAvailable(product) < 1){
            toast.error(t.carrito.agotado(product.titulo));
            return false;
        }
        setCart((prevCart) => [...prevCart, { ...product, toSell: 1 }]);
        return true;
    };

    const getTotalProducts = useMemo(() =>
        cart.reduce((total, product) => total + product.toSell, 0)
    , [cart]);

    const cartHasPhysical = useMemo(() =>
        cart.some((product) => product.formato === 'fisico')
    , [cart]);

    const updateAddress = (values) => {
        setAddress(values);
    };

    const updatePayment = (values) => {
        setPayment(values);
    };

    const initOrder = () => {
        setAddress({});
        setPayment({});
        setStepOrder(1);
    };

    const updateStepOrder = (value) => {
        setStepOrder(value);
    };

    const calculateTotal = useMemo(() =>
        round2(cart.reduce((total, cartItem) => total + cartItem.precio * cartItem.toSell, 0))
    , [cart]);

    const calculateSubTotal = useMemo(() =>
        round2(calculateTotal / (1 + IVA))
    , [calculateTotal]);

    const calculateIva = useMemo(() =>
        round2(calculateTotal - calculateSubTotal)
    , [calculateTotal, calculateSubTotal]);

    useEffect(() => {
        if(errors.length > 0){
            const timer = setTimeout(() => {
                setErrors([]);
            }, 5000);
            return () => clearTimeout(timer);
        }
    }, [errors]);

    return (
        <ProductContext.Provider value={{
            products,
            isLoading,
            getProducts,
            getAllProducts,
            createProduct,
            deleteProduct,
            getProductById,
            updateProductNoUpdateImage,
            updateProduct,
            errors,
            cart,
            clearCart,
            incProduct,
            decProduct,
            removeProduct,
            addToCart,
            getTotalProducts,
            cartHasPhysical,
            address,
            updateAddress,
            payment,
            updatePayment,
            stepOrder,
            initOrder,
            updateStepOrder,
            calculateSubTotal,
            calculateIva,
            calculateTotal
        }}>
            {children}
        </ProductContext.Provider>
    )
}
