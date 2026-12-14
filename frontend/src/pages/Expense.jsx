import React, { useState, useEffect } from 'react';
import { Bell, CalendarDays, Search, Trash2, Pencil, TrendingDown } from 'lucide-react';
import API from '../services/api.js';

import Header from '../components/Header.jsx';

const Expense = () => {
    const[expenses, setExpenses] = useState([]);
    const[loading, setLoading] = useState(true);
    const[error, setError] = useState('');
    const[searchTerm, setSearchTerm] = useState('');
    //for form submissions
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({
        title: '',
        amount: '',
        category: '',
        date: ''
    });
    //for editing
    const [editingExpenseId, setEditingExpenseId] = useState(null);

    //fetch all responses
    const fetchExpenses = async () => {
        try {
            const response = await API.get('/expenses');
            setExpenses(response.data.expenses);
        }
        catch(error) {
            setError(error.response?.data?.message || 'Failed to fetch expenses.');
        }
        finally {
            setLoading(false);
        }
    };

    //form submissions
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const expenseData = {
                ...formData,
                amount: Number(formData.amount)
            };
            if(editingExpenseId) {  //if edited or new form
                await API.put(`/expenses/${editingExpenseId}`, expenseData);
            }
            else {
                await API.post('/expenses', expenseData);  //refresh expenses after successful submissions
            }
            await fetchExpenses();
            //reset form
            setFormData({
                title: '',
                amount: '',
                category: '',
                date: ''
            });
            setEditingExpenseId(null);
            setShowForm(false);
        }
        catch(error) {
            console.log(error.response?.data || error);
            setError(error.response?.data?.message || 'Failed to add expense.'); 
        }
    };

    //delete an expense
    const handleDelete = async (id) => {
        const confirmDelete = window.confirm('Are you sure you want to delete this expense?');
        if (!confirmDelete) 
            return;
        try {
            await API.delete(`/expenses/${id}`);
            // Remove deleted expense from the UI
            setExpenses(expenses.filter(expense => expense._id !== id));
        }
        catch(error) {
            setError(error.response?.data?.message || 'Failed to delete expense.');
        }
    };

    useEffect(() => {
        fetchExpenses();
    }, []);

    //edit an expense
    const handleEdit = (expense) => {
        setEditingExpenseId(expense._id);
        setFormData({
            title: expense.title,
            amount: expense.amount,
            category: expense.category,
            date: new Date(expense.date).toISOString().split('T')[0]
        });

        setShowForm(true);
    };

    //format currency
    const formatCurrency = (amount) => {
        return `₹${Number(amount || 0).toLocaleString('en-IN')}`;
    };

    //search expenses
    const filteredExpenses = expenses.filter(expense => 
        expense.title.toLowerCase().includes(searchTerm.toLowerCase()) || expense.category.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if(loading) {
        return <p className='text-white p-8'>Loading expenses...</p>;
    }
    if(error) {
        return <p className='text-red-400 p-8'>{error}</p>;
    }


    return (
        <main className='flex-1 min-h-screen bg-[oklch(14%_0.025_265)] text-white p-8'>

            {/*Top Header*/}
            <Header />

            {/*Expense Summary*/}
            <div className="bg-gradient-to-br from-[oklch(21%_0.03_265)] to-[oklch(17%_0.025_265)] p-6 rounded-2xl border border-white/[0.07] mb-6">
                 <div className='flex items-center gap-3'>
                    <div className='p-3 rounded-xl bg-rose-400/10 text-rose-400'>
                        <TrendingDown size={22} />
                    </div>
                    <div>
                        <p className='text-sm text-gray-400'>Total Expenses</p>
                        <h2 className='text-2xl font-bold'>{formatCurrency(expenses.reduce((sum, expense) => sum+expense.amount, 0))}</h2>
                    </div>
                 </div>
            </div>

            <button onClick = {() => setShowForm(true)} className='flex items-center gap-2 bg-emerald-500 hover:bg-emerald-100 text-white px-4 py-3 rounded-xl mb-6'>+ Add Expense</button>

            {showForm && (
                <div className='bg-gradient-to-br from-[oklch(21%_0.03_265)] to-[oklch(17%_0.025_265)] p-6 rounded-2xl border border-white/[0.07] mb-6'>
                    <h2 className='text-lg font-semibold mb-5'>{editingExpenseId ? 'Edit Expense' : 'Add New Expense'}</h2>
                    <form onSubmit={handleSubmit} className='grid grid-cols-1 md:grid-cols-2 gap-5'>
                        <input
                            type="text"
                            required
                            placeholder="Title"
                            value={formData.title}
                            onChange={(e) => setFormData({...formData, title: e.target.value})}
                            className='bg-white/5 border border-white/10 rounded-xl p-3 outline-none'
                        />
                        <input
                            type="number"
                            required
                            placeholder="Amount"
                            value={formData.amount}
                            onChange={(e) => setFormData({...formData, amount: e.target.value})}
                            className="bg-white/5 border border-white/10 rounded-xl p-3 outline-none"
                        />
                        <input
                            type="text"
                            required
                            placeholder="Category"
                            value={formData.category}
                            onChange={(e) => setFormData({...formData, category: e.target.value})}
                            className="bg-white/5 border border-white/10 rounded-xl p-3 outline-none"
                        />
                        <input
                            type="date"
                            required
                            value={formData.date}
                            onChange={(e) => setFormData({...formData, date: e.target.value})}
                            className="bg-white/5 border border-white/10 rounded-xl p-3 outline-none"
                        />

                        <div className='md:col-span-2 flex gap-3'>
                            <button type='submit' className='bg-emerald-500 hover:bg-emerald-400 px-5 py-3 rounded-xl'>Save Expense</button>
                            <button type="button" onClick={() => {
                                setShowForm(false),
                                setEditingExpenseId(null),
                                setFormData({
                                    title: '',
                                    amount: '',
                                    category: '',
                                    date: ''
                                });
                            }}
                            className="bg-white/10 hover:bg-white/20 px-5 py-3 rounded-xl">Cancel</button>
                        </div>
                    </form>
                </div>
            )}

            {/*Search*/}
            <div className="bg-gradient-to-br from-[oklch(21%_0.03_265)] to-[oklch(17%_0.025_265)] p-4 rounded-2xl border border-white/[0.07] mb-6">
                <div className="flex items-center gap-3">
                    <Search size={20} className="text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search by title or category..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="bg-transparent outline-none w-full text-white placeholder:text-gray-500"
                    />
                </div>
            </div>

            {/*Expense Table*/}
            <div className="bg-gradient-to-br from-[oklch(21%_0.03_265)] to-[oklch(17%_0.025_265)] p-6 rounded-2xl border border-white/[0.07]">

                <h2 className="text-lg font-semibold mb-6">All Expenses</h2>
                {filteredExpenses.length === 0 ? (
                    <p className="text-gray-400 text-center py-8">No expenses found.</p>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="text-sm text-gray-400 border-b border-white/10">
                                    <th className="pb-4">Title</th>
                                    <th className="pb-4">Category</th>
                                    <th className="pb-4">Date</th>
                                    <th className="pb-4">Amount</th>
                                    <th className="pb-4">Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {filteredExpenses.map(expense => (
                                    <tr key={expense._id} className="border-b border-white/5 text-sm">
                                        <td className="py-4 font-medium">{expense.title}</td>
                                        <td className="py-4 text-gray-400">{expense.category}</td>
                                        <td className="py-4 text-gray-400">
                                            {new Date(expense.date).toLocaleDateString('en-IN')}
                                        </td>
                                        <td className="py-4 text-rose-400 font-semibold">
                                            {formatCurrency(expense.amount)}
                                        </td>
                                        <td className="py-4">
                                            <div className="flex items-center gap-3">
                                                <button onClick={() => handleEdit(expense)} className="text-blue-400 hover:text-blue-300" title='Edit Expense'>
                                                    <Pencil size={17} />
                                                </button>
                                                <button onClick={() => handleDelete(expense._id)} className="text-rose-400 hover:text-rose-300" title='Delete Expense'>
                                                    <Trash2 size={17} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </main>
    )
}

export default Expense;