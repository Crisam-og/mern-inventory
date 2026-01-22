import axios from "./axios";


export const createSaleRequest = (sale) => axios.post('/add-sale',sale)