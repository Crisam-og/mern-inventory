import axios from "./axios";

export const getProductRequest = () => axios.get('/products')
export const getProductById = (id) => axios.get(`/product/${id}`)
export const createProductRequest = async (formData) => {
  return axios.post("/create-product", formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    }
  });
};
export const updateProductRequest = (id, product) => {
  return axios.put(`/update-product/${id}`, product, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  });
}
export const deleteProductRequest = (id) => axios.delete(`/delete-product/${id}`)
