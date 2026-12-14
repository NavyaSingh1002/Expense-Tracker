import Expense from '../models/expenseModel.js';

//add a new expense
const addExpense = async (req, res) => {
    try {
        const {title, amount, category, date} = req.body;

        if(!title || amount === undefined || amount === null || amount <= 0 || !category) {
            return res.status(400).json({message: 'Please fill all required fields.'});
        }
        const expense = await Expense.create({
                title,
                amount,
                category,
                date,
                user: req.user._id
            })
        res.status(201).json({message: 'Expense added successfully!',
            expense
        });
    }
    catch(error) {
        res.status(500).json({message: 'Server error',
            error: error.message
        });
    }
};

//get all expenses
const getExpense = async (req, res) => {
    try{
        const expenses = await Expense.find({
            user: req.user._id
        });
        res.status(200).json({expenses});
    }
    catch(error) {
        return res.status(500).json({message: 'Server error',
            error: error.message
        });
    }
};

//update an expense
const updateExpense = async (req, res) => {
    try {
        const {id} = req.params;  //gets id from the url, that needs to be updated
        const expense = await Expense.findOneAndUpdate(
            {_id: id, user: req.user._id},
            req.body,
            {new: true, runValidators: true}
        );
        if(!expense) {
            return res.status(404).json({message: 'Expense not found.'});
        }
        res.status(200).json({message: 'Expense updated successfully.',
            expense
        });
    }
    catch(error) {
        return res.status(500).json({message: 'Server error',
            error: error.message
        });
    }
};

//delete an expense
const deleteExpense = async(req, res) => {
    try {
        const {id} = req.params;   //gets id from the url, that needs to be deleted
        const expense = await Expense.findOneAndDelete({_id: id, user: req.user._id});   //finds using id and user
        if(!expense) {
            return res.status(404).json({message: 'Expense not found.'});
        }
        res.status(200).json({message: 'Expense deleted succesfully.',
            expense
        });
    }
    catch(error) {
        return res.status(500).json({message: 'Server error', 
            error: error.message
        });
    }
}

export { addExpense, getExpense, updateExpense, deleteExpense };