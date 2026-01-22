import express from 'express';

import { create, deleteCategory, getAllCategories, updateCategory } from "../controllers/categoryController.js"
import { authRequired } from '../middlewares/validateToken.js'

const route = express.Router();

route.post('/create-category', authRequired, create);
route.get('/list-categories', authRequired, getAllCategories);
route.put('/update-category/:id',authRequired, updateCategory);
route.delete('/delete-category/:id', authRequired, deleteCategory);

export default route;