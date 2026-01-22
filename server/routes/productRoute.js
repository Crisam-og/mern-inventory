import express from 'express';

import { createProduct, deleteProduct, getAllProduct, getProductById, updateProduct } from "../controllers/productController.js"
import { authRequired } from '../middlewares/validateToken.js'
import { validateSchema } from '../middlewares/validatorMiddleware.js'
import { productCreateSchema } from '../validators/product.validator.js'
import { upload } from '../middlewares/validarImage.js';

const route = express.Router();

route.post('/create-product',authRequired, upload.single('image'), validateSchema(productCreateSchema), createProduct);
route.get('/products',authRequired, getAllProduct);
route.get('/product/:id',authRequired, getProductById);
route.put('/update-product/:id',authRequired, upload.single('image'), validateSchema(productCreateSchema), updateProduct);
route.delete('/delete-product/:id',authRequired, deleteProduct);


export default route;

//router.post('/create-product', upload.single('image'), productController.createProduct);