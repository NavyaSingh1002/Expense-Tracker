import jwt from 'jsonwebtoken';
import User from '../models/userModel.js';

const authMiddleware = async (req, res, next) => {    //passes control to next middle or route handler
    try {
        const token = req.headers.authorization;    //extracts tooken from request's authorization header
        if(!token || !token.startsWith('Bearer ')) {
            return res.status(401).json({message: 'Access denied. No token provided'});
        }

        const actualToken = token.split(' ')[1];
        const decoded = jwt.verify (actualToken, process.env.JWT_SECRET);

        req.user = await User.findById(decoded.id).select('-password');   //exclude password in returning data from db
        if(!req.user) {
            return res.status(401).json({message: 'User not found.'});
        }
        next();
    }

    catch(error) { 
        res.status(401).json({message: 'Invalid token'});
    }
};


export default authMiddleware;