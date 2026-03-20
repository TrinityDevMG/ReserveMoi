import express from 'express';
import { getEtages } from '../controllers/etages.controller.js';
import { verifyToken } from '../middlewares/auth.middleware.js';


const router = express.Router();

router.get('/', verifyToken ,  getEtages);

export default router;