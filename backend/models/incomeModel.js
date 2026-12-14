import mongoose from 'mongoose';

const incomeSchema = new mongoose.Schema ({
        title: {
            type:String,
            required: true,
            trim: true
        },
        category: {
            type:String,
            required: true
        },
        amount: {
            type: Number,
            required: true,
            min: 0
        },
        date: {
            type: Date,
            default: Date.now
        },
        user :{
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true
        }
    },
    {
        timestamps: true
    }
);

const Income = mongoose.model('Income', incomeSchema);

export default Income;