import express from 'express'
import { create, deleteUser, updateUser, getAllUsers } from '../controllers/userController.js'
import { authRequired } from '../middlewares/validateToken.js'
import { validateSchema } from '../middlewares/validatorMiddleware.js'
import { registerUserSchema } from '../validators/auth.schema.js'


const route = express.Router();

route.post('/create-user', validateSchema(registerUserSchema), create);
route.get('/users', getAllUsers, validateSchema(registerUserSchema), create)
route.put('/update-user/:id', validateSchema(registerUserSchema), updateUser);
route.delete('/delete-user/:id', validateSchema(registerUserSchema), deleteUser);


export default route;