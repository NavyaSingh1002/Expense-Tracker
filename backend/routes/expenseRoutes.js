import express from 'express';
import { addExpense, getExpense, updateExpense, deleteExpense } from'../controllers/expenseController.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();

//add
router.post('/', authMiddleware, addExpense);     //this is where next() comes into use

//get
router.get('/', authMiddleware, getExpense);


//update
router.put('/:id', authMiddleware, updateExpense);

//delete
router.delete('/:id', authMiddleware, deleteExpense);

export default router;