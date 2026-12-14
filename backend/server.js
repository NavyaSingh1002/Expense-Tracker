import express from 'express';
import connectDB from './config/db.js';
import dotenv from 'dotenv';
import authRoutes from './routes/authRoutes.js';
import expenseRoutes from './routes/expenseRoutes.js';
import incomeRoutes from './routes/incomeRoutes.js';
import dashboardRoutes from './routes/dashboardRoutes.js';
import cors from 'cors';


dotenv.config();

const app = express();

app.disable('etag');

//middleware
app.use(cors({
    origin: [
        'http://localhost:5173',
        'https://expense-tracker-orpin-omega-20.vercel.app'
    ],
    credentials: true
}));

app.use(express.json());


//
app.get('/', (req, res) => {
    res.send('Express Tracker API is running.');
});

//
app.use('/api/auth', authRoutes);

//expense router
app.use('/api/expenses', expenseRoutes);

//income router
app.use('/api/income', incomeRoutes)

//dashboard router
app.use('/api/dashboard', dashboardRoutes);

//connection to port
const PORT = process.env.PORT || 5000;

const startServer = async () => {
    await connectDB();
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
};

startServer();

