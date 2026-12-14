import React, { useState, useEffect } from 'react';
import API from '../services/api.js';
import Header from '../components/Header.jsx';
import { Search, TrendingUp, TrendingDown, ArrowUpDown, ReceiptText } from 'lucide-react';

const Transactions = () => {
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const [searchTerm, setSearchTerm] = useState('');
    const [filterType, setFilterType] = useState('all');

    // Fetch income and expenses
    const fetchTransactions = async () => {
        try {
            setLoading(true);
            setError('');

            const [expenseResponse, incomeResponse] = await Promise.all([
                API.get('/expenses'),
                API.get('/income')
            ]);
            const expenses = expenseResponse.data.expenses.map((expense) => ({
                ...expense,
                type: 'expense'
            }));
            const incomes = incomeResponse.data.incomes.map((income) => ({
                ...income,
                type: 'income'
            }));
            // Combine both arrays
            const allTransactions = [...expenses, ...incomes];

            // Sort by latest date
            allTransactions.sort((a, b) => {
                return new Date(b.date) - new Date(a.date);
            });

            setTransactions(allTransactions);
        }
        catch (error) {
            setError(
                error.response?.data?.message ||
                'Failed to load transactions.'
            );
        }
        finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTransactions();
    }, []);

    // Currency formatter
    const formatCurrency = (amount) => {
        return `₹${Number(amount || 0).toLocaleString('en-IN')}`;
    };

    // Date formatter
    const formatDate = (date) => {
        const parsedDate = new Date(date);
        if (isNaN(parsedDate.getTime())) {
            return 'Invalid date';
        }
        return parsedDate.toLocaleDateString('en-IN', {
            day: '2-digit',
            month: 'short',
            year: 'numeric'
        });
    };

    // Search and filter
    const filteredTransactions = transactions.filter((transaction) => {
        const matchesSearch = transaction.title.toLowerCase().includes(searchTerm.toLowerCase()) || transaction.category.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesType = filterType === 'all' || transaction.type === filterType;
        return matchesSearch && matchesType;
    });

    if (loading) {
        return (
            <main className="min-h-screen bg-[oklch(14%_0.025_265)] text-white p-8">
                <p>Loading transactions...</p>
            </main>
        );
    }
    if (error) {
        return (
            <main className="min-h-screen bg-[oklch(14%_0.025_265)] text-red-400 p-8">{error}</main>
        );
    }

    return (
        <main className="min-h-screen bg-[oklch(14%_0.025_265)] text-white p-8">
            <Header />

            {/* Page Heading */}
            <div className="mb-8">
                <h1 className="text-2xl font-bold mb-2">Transactions</h1>
                <p className="text-gray-400">View and manage all your financial transactions.</p>
            </div>

            {/* Summary */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">

                <div className="bg-gradient-to-br from-[oklch(21%_0.03_265)] to-[oklch(17%_0.025_265)] p-6 rounded-2xl border border-white/[0.07]">
                    <p className="text-sm text-gray-400">Total Transactions</p>
                    <h2 className="text-2xl font-bold mt-2">{transactions.length}</h2>
                    <ReceiptText className="text-blue-400 mt-3" size={22} />
                </div>

                <div className="bg-gradient-to-br from-[oklch(21%_0.03_265)] to-[oklch(17%_0.025_265)] p-6 rounded-2xl border border-white/[0.07]">
                    <p className="text-sm text-gray-400">Income Transactions</p>
                    <h2 className="text-2xl font-bold mt-2 text-emerald-400">{transactions.filter((item) => item.type === 'income').length}</h2>
                    <TrendingUp className="text-emerald-400 mt-3" size={22} />
                </div>

                <div className="bg-gradient-to-br from-[oklch(21%_0.03_265)] to-[oklch(17%_0.025_265)] p-6 rounded-2xl border border-white/[0.07]">
                    <p className="text-sm text-gray-400">Expense Transactions</p>
                    <h2 className="text-2xl font-bold mt-2 text-rose-400">{transactions.filter((item) => item.type === 'expense').length}</h2>
                    <TrendingDown className="text-rose-400 mt-3" size={22} />
                </div>
            </div>

            {/* Transactions Table */}
            <div className="bg-gradient-to-br from-[oklch(21%_0.03_265)] to-[oklch(17%_0.025_265)] rounded-2xl border border-white/[0.07] p-6">

                {/* Search and Filters */}
                <div className="flex flex-col lg:flex-row justify-between gap-4 mb-6">

                    <div>
                        <h2 className="text-lg font-semibold">All Transactions</h2>
                        <p className="text-sm text-gray-400 mt-1">{filteredTransactions.length} transactions found</p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3">
                        {/* Search */}
                        <div className="relative">
                            <Search
                                size={18}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                            />

                            <input
                                type="text"
                                placeholder="Search transactions..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-3 outline-none focus:border-emerald-400 w-full"
                            />
                        </div>

                        {/* Filter */}
                        <select
                            value={filterType}
                            onChange={(e) => setFilterType(e.target.value)}
                            className="bg-[oklch(17%_0.025_265)] border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-emerald-400"
                        >
                            <option value="all">All Transactions</option>
                            <option value="income">Income</option>
                            <option value="expense">Expenses</option>
                        </select>
                    </div>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-white/10 text-gray-400 text-sm">
                                <th className="py-4 px-4 font-medium">Title</th>
                                <th className="py-4 px-4 font-medium">Category</th>
                                <th className="py-4 px-4 font-medium">Date</th>
                                <th className="py-4 px-4 font-medium">Type</th>
                                <th className="py-4 px-4 font-medium text-right">Amount</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredTransactions.length === 0 ? (
                                <tr>
                                    <td colSpan="5" className="text-center py-12 text-gray-400">No transactions found.</td>
                                </tr>
                            ) : (
                                filteredTransactions.map((transaction) => (
                                    <tr key={`${transaction.type}-${transaction._id}`} className="border-b border-white/[0.05] hover:bg-white/[0.03] transition-colors">
                                        <td className="py-4 px-4 font-medium">{transaction.title}</td>
                                        <td className="py-4 px-4 text-gray-400">{transaction.category}</td>
                                        <td className="py-4 px-4 text-gray-400 whitespace-nowrap">{formatDate(transaction.date)}</td>
                                        <td className="py-4 px-4">
                                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                                                transaction.type === 'income' ? 'bg-emerald-400/10 text-emerald-400' : 'bg-rose-400/10 text-rose-400'
                                            }`}>
                                                {transaction.type === 'income' ? 'Income' : 'Expense'}
                                            </span>
                                        </td>
                                        <td className={`py-4 px-4 text-right font-semibold whitespace-nowrap ${
                                            transaction.type === 'income' ? 'text-emerald-400' : 'text-rose-400'
                                        }`}>
                                            {transaction.type === 'income' ? '+' : '-'}
                                            {formatCurrency(transaction.amount)}
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </main>
    );
};

export default Transactions;