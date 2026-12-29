import { useState, useEffect } from 'react';
import { OrderContext } from './UseOrdersContext';
import { useAuth } from './UseAuthContext';
import { createOrderRequest, updateStatusOrderRequest, confirmPaymentRequest,
         getOrdersRequest, getUserOrderRequest,
         getOrderByIdRequest, deleteOrderRequest
       } from '../api/orders';
import { toast } from 'react-toastify';
import { useIdioma } from '../i18n/IdiomaContext';
import { mensajesDeError } from '../i18n/servidor';


export const OrdersProvider = ({ children }) => {
    const { isAdmin } = useAuth();
    const i18n = useIdioma();
    const { t } = i18n;
    // null mientras llega la primera respuesta, para no decir "no hay pedidos" antes de tiempo
    const [orders, setOrders] = useState(null);
    const [errors, setErrors] = useState([]);

    useEffect(() => {
        if (errors.length > 0) {
            const timer = setTimeout(() => {
                setErrors([]);
            }, 5000);
            return () => clearTimeout(timer);
        }
    }, [errors]);

    const showError = (error) => {
        const messages = mensajesDeError(error, i18n);
        toast.error(messages.join(' '));
        setErrors(messages);
    };

    const getOrders = async () => {
        try {
            const res = isAdmin
                ? await getOrdersRequest()
                : await getUserOrderRequest();
            setOrders(res.data);
        } catch (error) {
            showError(error);
            setOrders((previos) => previos ?? []);
        }
    };

    const createOrder = async (order) => {
        try {
            await createOrderRequest(order);
            await getOrders();
            toast.success(t.pedidos.creado);
            return true;
        } catch (error) {
            showError(error);
            return false;
        }
    };

    const updateStatusOrder = async (id, estatus) => {
        try {
            await updateStatusOrderRequest(id, estatus);
            await getOrders();
            toast.success(t.pedidos.actualizado(t.pedidos.estatus[estatus.estatus]));
            return true;
        } catch (error) {
            showError(error);
            return false;
        }
    };

    const confirmPayment = async (id) => {
        try {
            await confirmPaymentRequest(id);
            await getOrders();
            toast.success(t.pedidos.pagoConfirmado);
            return true;
        } catch (error) {
            showError(error);
            return false;
        }
    };

    const getOrderById = async (id) => {
        try {
            const res = await getOrderByIdRequest(id);
            return res.data;
        } catch (error) {
            showError(error);
        }
    };

    const deleteOrder = async (id) => {
        try {
            await deleteOrderRequest(id);
            await getOrders();
            toast.success(t.pedidos.borrado);
            return true;
        } catch (error) {
            showError(error);
            return false;
        }
    };

    return (
        <OrderContext.Provider value={{
            orders,
            errors,
            getOrders,
            createOrder,
            updateStatusOrder,
            confirmPayment,
            getOrderById,
            deleteOrder
        }}>
            {children}
        </OrderContext.Provider>
    )
}
