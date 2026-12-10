import axios from './axiosInstance';

export const getCodesRequest = (productId) => axios.get(`/products/${productId}/codes`);

export const addCodesRequest = (productId, codigos) =>
    axios.post(`/products/${productId}/codes`, { codigos });

export const deleteCodeRequest = (productId, codeId) =>
    axios.delete(`/products/${productId}/codes/${codeId}`);
