import express from 'express';
import {registerUser, loginUser} from '../controllers/authController.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();

// temporary test route
router.get('/test', (req, res) => {
    res.send('Auth routes are working!');
});

//registration route
router.post('/register', registerUser);
router.post('/login', loginUser)

//
router.get('/profile', authMiddleware, (req, res) => {
    res.status(200).json({ message: 'You are authenticated!',
        user: req.user
    });
});

export default router;