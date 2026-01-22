import express from 'express'
import { login, logout, verifyToken, profile } from '../controllers/loginController.js'
import { authRequired } from '../middlewares/validateToken.js'
import { validateSchema } from '../middlewares/validatorMiddleware.js'
import { loginUserSchema } from '../validators/auth.schema.js'

const route = express.Router();

route.post('/login-user', validateSchema(loginUserSchema), login);
route.post('/logout', logout);
route.get('/verify', verifyToken)
route.get('/profile', authRequired, profile);


export default route;