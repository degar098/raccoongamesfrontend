import axios from './axiosInstance';

export const createOrderRequest = (order) => axios.post('/orders', order);

export const updateStatusOrderRequest = (id, estatus) => axios.patch(`/orders/${id}/status`, estatus);

export const confirmPaymentRequest = (id) => axios.patch(`/orders/${id}/payment`);

export const getOrdersRequest = () => axios.get('/orders/all');

export const getUserOrderRequest = () => axios.get('/orders');

export const getOrderByIdRequest = (id) => axios.get(`/orders/${id}`);

export const deleteOrderRequest = (id) => axios.delete(`/orders/${id}`);
