import axios from './axiosInstance';

export const getAllProductsRequest = () => axios.get('/getallproducts');

export const getProductsRequest = () => axios.get('/products');

export const createProductRequest = (product) => axios.post('/products', product, {
    headers: {
        'Content-Type': 'multipart/form-data'
    }
});

export const getProductRequest = (id) => axios.get('/products/' + id);

export const deleteProductRequest = (id) => axios.delete('/products/' + id);

export const updateProductRequest = (id, product) =>
    axios.put('/products/updatewithimage/' + id, product, {
        headers: {
            'Content-Type': 'multipart/form-data'
        }
    });

export const updateProductRequestNoUpdateImage = (id, product) => axios.put('/products/' + id, product);
