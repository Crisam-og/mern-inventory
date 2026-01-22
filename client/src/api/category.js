import axios from "./axios";

export const getCategoryRequest = () => axios.get('/list-categories')
//export const createProductRequest = (product) => axios.post('/create-product',product)
//export const updateProductRequest = (product) => axios.put(`/update-product/${product._id}`,product)
//export const deleteProductRequest = (id) => axios.delete(`/delete-product/${id}`)