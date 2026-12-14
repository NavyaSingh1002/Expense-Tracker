import { addIncome, getIncome, updateIncome, deleteIncome } from '../controllers/incomeController.js';
import express from 'express';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();

//add
router.post('/', authMiddleware, addIncome);

//get
router.get('/', authMiddleware, getIncome);

//update
router.put('/:id', authMiddleware, updateIncome);

//delete
router.delete('/:id', authMiddleware, deleteIncome);

export default router;