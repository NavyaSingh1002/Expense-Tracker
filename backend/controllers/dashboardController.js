import Expense from '../models/expenseModel.js';
import Income from '../models/incomeModel.js';
import mongoose from 'mongoose';

const getDashboardData = async (req, res) => {
    try {
        const incomes = await Income.find({user: req.user._id});
        const expenses = await Expense.find({user: req.user._id});
        //calculations
        const totalIncome = incomes.reduce((sum, income) => {
            return sum + income.amount;
        }, 0);
        const totalExpense = expenses.reduce((sum, expenses) => {
            return sum + expenses.amount;
        }, 0);
        const balance = totalIncome - totalExpense;

        //category breakdown
        const categoryBreakdown = await Expense.aggregate([
            {
                $match: {    //expenses of logged-in user only, not others
                    user: new mongoose.Types.ObjectId(req.user._id)
                }
            },
            {
                $group: {   //gifting same category expenses
                    _id: '$category',
                    total: { $sum: '$amount'}
                }
            },
            {
                $sort: {
                    total: -1
                }
            }
        ]);

        //cash flow
        const currentYear = new Date().getFullYear();
        const startDate = new Date(currentYear, 0, 1);
        const endDate = new Date(currentYear+1, 0, 1);

        const monthlyIncome = await Income.aggregate([
            {
                $match: {
                    user: new mongoose.Types.ObjectId(req.user._id),
                    date: { $gte: startDate, $lt: endDate }
                }
            },
            {
                $group: {
                    _id: { $month: '$date' },
                    total: { $sum: '$amount' }
                }
            }
        ]);
        const monthlyExpenses = await Expense.aggregate([
            {
                $match: {
                    user: new mongoose.Types.ObjectId(req.user._id),
                    date: { $gte: startDate, $lt: endDate }
                }
            },
            {
                $group: {
                    _id: { $month: '$date' },
                    total: { $sum: '$amount' }
                }
            }
        ]);

        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        const monthlyCashFlow = months.map((month, index) => {
            const monthNumber = index+1;
            const income = monthlyIncome.find(item => item._id === monthNumber);
            const expense = monthlyExpenses.find(item => item._id === monthNumber);

            return {
                month,
                income: income ? income.total : 0,
                expenses: expense ? expense.total : 0
            };
        });
        res.status(200).json({totalIncome, totalExpense, balance, categoryBreakdown, monthlyCashFlow});
    }
    catch(error) {
        return res.status(500).json({message: 'Server error.',
            error: error.message
        });
    }
};

export default getDashboardData;