import getDashboardData from '../controllers/dashboardController.js';
import express from 'express';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', authMiddleware, getDashboardData);

export default router;