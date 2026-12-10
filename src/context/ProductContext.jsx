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

const SERVER_ERROR = ['Error al comunicarse con el servidor'];
const IVA = 0.16;
const round2 = (value) => Math.round(value * 100) / 100;

export const ProductsProvider = ({children}) => {
    const [products, setProducts] = useState([]);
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
            setErrors(error.response?.data?.message ?? SERVER_ERROR);
        }
    };

    const getAllProducts = async () => {
        try{
            const res = await getAllProductsRequest();
            setProducts(res.data);
        }catch(error){
            setErrors(error.response?.data?.message ?? SERVER_ERROR);
        }
    };

    const createProduct = async (product) => {
        try{
            await createProductRequest(product);
            return true;
        }catch(error){
            setErrors(error.response?.data?.message ?? SERVER_ERROR);
            return false;
        }
    };

    const deleteProduct = async (id) => {
        try{
            await deleteProductRequest(id);
            await getProducts();
            return true;
        }catch(error){
            setErrors(error.response?.data?.message ?? SERVER_ERROR);
            return false;
        }
    };

    const getProductById = async (id) => {
        try{
            const res = await getProductRequest(id);
            return res.data;
        }catch(error){
            setErrors(error.response?.data?.message ?? SERVER_ERROR);
        }
    };

    const updateProductNoUpdateImage = async (id, product) => {
        try{
            await updateProductRequestNoUpdateImage(id, product);
            return true;
        }catch(error){
            setErrors(error.response?.data?.message ?? SERVER_ERROR);
            return false;
        }
    };

    const updateProduct = async (id, product) => {
        try{
            await updateProductRequest(id, product);
            return true;
        }catch(error){
            setErrors(error.response?.data?.message ?? SERVER_ERROR);
            return false;
        }
    };


    const clearCart = () => {
        setCart([]);
    };

    const incProduct = (idItem) => {
        const item = cart.find((product) => product._id === idItem);
        if(!item) return;

        const max = maxAvailable(item);
        if(item.toSell >= max){
            toast.warn(`Ha alcanzado el máximo de ${max} disponibles de "${item.titulo}"`);
            return;
        }
        setCart((prevCart) =>
            prevCart.map((cartItem) =>
                cartItem._id === idItem
                    ? { ...cartItem, toSell: cartItem.toSell + 1 }
                    : cartItem
            )
        );
        toast.success('Producto agregado al carrito');
    };

    const decProduct = (idItem) => {
        const item = cart.find((product) => product._id === idItem);
        if(!item) return;

        if(item.toSell > 1){
            setCart((prevCart) =>
                prevCart.map((cartItem) =>
                    cartItem._id === idItem
                        ? { ...cartItem, toSell: cartItem.toSell - 1 }
                        : cartItem
                )
            );
        }else{
            setCart((prevCart) => prevCart.filter((product) => product._id !== idItem));
        }
        toast.warn('Producto eliminado del carrito');
    };

    const removeProduct = (idItem) => {
        setCart((prevCart) => prevCart.filter((product) => product._id !== idItem));
        toast.warn('Producto eliminado del carrito');
    };

    const addToCart = (product) => {
        const existingProduct = cart.find((productCart) => productCart._id === product._id);

        if(existingProduct){
            incProduct(product._id);
            return;
        }
        if(maxAvailable(product) < 1){
            toast.error(`"${product.titulo}" está agotado`);
            return;
        }
        setCart((prevCart) => [...prevCart, { ...product, toSell: 1 }]);
        toast.success('Producto agregado al carrito');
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
