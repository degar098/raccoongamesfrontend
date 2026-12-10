import { useState, useEffect } from 'react';
import { OrderContext } from './UseOrdersContext';
import { useAuth } from './UseAuthContext';
import { createOrderRequest, updateStatusOrderRequest, confirmPaymentRequest,
         getOrdersRequest, getUserOrderRequest,
         getOrderByIdRequest, deleteOrderRequest
       } from '../api/orders';
import { toast } from 'react-toastify';
import { ESTATUS } from '../utils/orderOptions';
import { labelOf } from '../utils/productOptions';

const getErrorMessages = (error, defaultMessage) => {
    const message = error.response?.data?.message;
    if (Array.isArray(message)) return message;
    if (message) return [message];
    return [defaultMessage];
};

export const OrdersProvider = ({ children }) => {
    const { isAdmin } = useAuth();
    const [orders, setOrders] = useState([]);
    const [errors, setErrors] = useState([]);

    useEffect(() => {
        if (errors.length > 0) {
            const timer = setTimeout(() => {
                setErrors([]);
            }, 5000);
            return () => clearTimeout(timer);
        }
    }, [errors]);

    const showError = (error, defaultMessage) => {
        const messages = getErrorMessages(error, defaultMessage);
        toast.error(messages.join(', '));
        setErrors(messages);
    };

    const getOrders = async () => {
        try {
            const res = isAdmin
                ? await getOrdersRequest()
                : await getUserOrderRequest();
            setOrders(res.data);
        } catch (error) {
            showError(error, 'Error al obtener los pedidos');
        }
    };

    const createOrder = async (order) => {
        try {
            await createOrderRequest(order);
            await getOrders();
            toast.success('Pedido creado correctamente');
            return true;
        } catch (error) {
            showError(error, 'Error al crear el pedido');
            return false;
        }
    };

    const updateStatusOrder = async (id, estatus) => {
        try {
            await updateStatusOrderRequest(id, estatus);
            await getOrders();
            toast.success('Estatus del pedido actualizado a ' + labelOf(ESTATUS, estatus.estatus));
            return true;
        } catch (error) {
            showError(error, 'Error al actualizar el estatus del pedido');
            return false;
        }
    };

    const confirmPayment = async (id) => {
        try {
            await confirmPaymentRequest(id);
            await getOrders();
            toast.success('Pago confirmado correctamente');
            return true;
        } catch (error) {
            showError(error, 'Error al confirmar el pago');
            return false;
        }
    };

    const getOrderById = async (id) => {
        try {
            const res = await getOrderByIdRequest(id);
            return res.data;
        } catch (error) {
            showError(error, 'Error al obtener el pedido');
        }
    };

    const deleteOrder = async (id) => {
        try {
            await deleteOrderRequest(id);
            await getOrders();
            toast.success('Pedido eliminado correctamente');
            return true;
        } catch (error) {
            showError(error, 'Error al eliminar el pedido');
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
