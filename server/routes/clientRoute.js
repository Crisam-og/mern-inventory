import express from 'express';

import { create } from "../controllers/clientController.js"

const route = express.Router();

route.post('/create-client', create);

export default route;