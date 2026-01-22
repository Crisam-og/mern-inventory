import express from 'express';
import { authRequired } from '../middlewares/validateToken.js'
import { createSaleWithDetails } from '../controllers/cartShopping.js';

const route = express.Router();

route.post('/add-sale', authRequired, createSaleWithDetails)

export default route;