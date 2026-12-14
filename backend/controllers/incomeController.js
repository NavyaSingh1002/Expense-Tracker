import Income from '../models/incomeModel.js';

//add income
const addIncome = async (req, res) => {
    try {
        const {title, amount, category, date} = req.body;
        if(!title || amount ===undefined || amount === null || amount <=0 || !category) {
            return res.status(400).json({message: 'Please fill all rewuired fields.'});
        }
        const income = await Income.create({
            title,
            amount,
            category,
            date,
            user: req.user._id
        });
        res.status(201).json({message: 'Income added successfully!',
            income
        });
    }
    catch(error) {
        return res.status(500).json({message: 'Server error.', 
            error: error.message
        });
    }
};

//get incomes
const getIncome = async (req, res) => {
    try {
        const incomes = await Income.find({
            user: req.user._id
        });
        res.status(200).json({incomes});
    }
    catch(error) {
        return res.status(500).json({message: 'Server error.', 
            error: error.message
        });
    }
};

//update any income
const updateIncome = async (req, res) => {
    try {
        const {id} = req.params;
        const income = await Income.findOneAndUpdate(
            {_id: id, user: req.user._id},
            req.body,
            {new: true, runValidators: true}
        );
        if(!income) {
            return res.status(404).json({message: 'Income not found.'});
        }
        res.status(200).json({message: 'Income updated successfully.',
            income
        });
    }
    catch(error) {
        return res.status(500).json({message: 'Server error.', 
            error: error.message
        });
    }
};

//delete any income
const deleteIncome = async (req, res) => {
    try {
        const {id} = req.params;
        const income = await Income.findOneAndDelete(
            {_id: id, user: req.user._id}
        );
        if(!income) {
            return res.status(404).json({message: 'income not found.'});
        }
        res.status(200).json({message: 'Income deleted successfully.',
            income})
    }
    catch(error) {
        return res.status(500).json({message: 'Server error.', 
            error: error.message
        });
    }
};


export { addIncome, getIncome, updateIncome, deleteIncome };