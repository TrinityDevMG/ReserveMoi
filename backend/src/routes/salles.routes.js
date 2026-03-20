import express from 'express';
import { getSalles, getSalleById } from '../controllers/salles.controller.js';
import { verifyToken } from '../middlewares/auth.middleware.js';

const router = express.Router();

router.get('/', verifyToken , getSalles);
router.get('/:id', verifyToken ,  getSalleById);

export default router;