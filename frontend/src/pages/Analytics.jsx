import React, { useState, useEffect } from 'react';
import API from '../services/api.js';
import Header from '../components/Header.jsx';
import { Wallet, TrendingUp, TrendingDown, PiggyBank } from 'lucide-react';
import {ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, PieChart, Pie, Cell } from 'recharts';

const Analytics = () => {
    const [dashboardData, setDashboardData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const fetchAnalytics = async () => {
        try {
            const response = await API.get('/dashboard');
            setDashboardData(response.data);
        }
        catch(error) {
            setError(error.response?.data?.message || 'Failed to load analytics data.');
        }
        finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAnalytics();
    }, []);

    if(loading) {
        return <p className="text-white p-8">Loading analytics...</p>;
    }
    if(error) {
        return <p className="text-red-400 p-8">{error}</p>;
    }

    const formatCurrency = (amount) => {
        return `₹${Number(amount || 0).toLocaleString('en-IN')}`;
    };

    // %age 
    const savingsRate = dashboardData.totalIncome > 0 ? ((dashboardData.balance / dashboardData.totalIncome) * 100).toFixed(1) : 0;

    //insights
    const topCategory = dashboardData.categoryBreakdown.length > 0 ? dashboardData.categoryBreakdown[0] : null;
    const averageMonthlyExpense = dashboardData.totalExpense / 12;
    const expenseRate = dashboardData.totalIncome > 0 ? ((dashboardData.totalExpense / dashboardData.totalIncome) * 100).toFixed(1) : 0;



    return (
        <main className="flex-1 min-h-screen bg-[oklch(14%_0.025_265)] text-white p-8">
            <Header />

            <h1 className="text-2xl font-bold mb-2">Analytics</h1>
            <p className="text-gray-400 mb-8">Understand your financial performance.</p>

            {/*Summary Cards*/}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
                {/* Total Income */}
                <div className="bg-gradient-to-br from-[oklch(21%_0.03_265)] to-[oklch(17%_0.025_265)] p-6 rounded-2xl border border-white/[0.07]">
                    <div className="flex justify-between items-center">
                        <div>
                            <p className="text-sm text-gray-400">Total Income</p>
                            <h2 className="text-2xl font-bold mt-2">{formatCurrency(dashboardData.totalIncome)}</h2>
                        </div>
                        <div className="p-3 rounded-xl bg-emerald-400/10 text-emerald-400">
                            <TrendingUp size={22} />
                        </div>
                    </div>
                </div>

                {/* Total Expenses */}
                <div className="bg-gradient-to-br from-[oklch(21%_0.03_265)] to-[oklch(17%_0.025_265)] p-6 rounded-2xl border border-white/[0.07]">
                    <div className="flex justify-between items-center">
                        <div>
                            <p className="text-sm text-gray-400">Total Expenses</p>
                            <h2 className="text-2xl font-bold mt-2">{formatCurrency(dashboardData.totalExpense)}</h2>
                        </div>
                        <div className="p-3 rounded-xl bg-rose-400/10 text-rose-400">
                            <TrendingDown size={22} />
                        </div>
                    </div>
                </div>

                {/* Balance */}
                <div className="bg-gradient-to-br from-[oklch(21%_0.03_265)] to-[oklch(17%_0.025_265)] p-6 rounded-2xl border border-white/[0.07]">
                    <div className="flex justify-between items-center">
                        <div>
                            <p className="text-sm text-gray-400">Current Balance</p>
                            <h2 className="text-2xl font-bold mt-2">{formatCurrency(dashboardData.balance)}</h2>
                        </div>
                        <div className="p-3 rounded-xl bg-blue-400/10 text-blue-400">
                            <Wallet size={22} />
                        </div>
                    </div>
                </div>

                {/* Savings Rate */}
                <div className="bg-gradient-to-br from-[oklch(21%_0.03_265)] to-[oklch(17%_0.025_265)] p-6 rounded-2xl border border-white/[0.07]">
                    <div className="flex justify-between items-center">
                        <div>
                            <p className="text-sm text-gray-400">Savings Rate</p>
                            <h2 className="text-2xl font-bold mt-2">{savingsRate}%</h2>
                        </div>
                        <div className="p-3 rounded-xl bg-purple-400/10 text-purple-400">
                            <PiggyBank size={22} />
                        </div>
                    </div>
                </div>
            </div>

                {/*Insights*/}
                <div className="mt-8">
                    <h2 className="text-xl font-semibold mb-2">Financial Insights</h2>
                    <p className="text-gray-400 text-sm mb-6">A quick overview of your financial habits.</p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
                        {/* Top Spending Category */}
                        <div className="bg-gradient-to-br from-[oklch(21%_0.03_265)] to-[oklch(17%_0.025_265)] p-6 rounded-2xl border border-white/[0.07]">
                            <p className="text-sm text-gray-400">Top Spending Category</p>
                            <h3 className="text-xl font-bold mt-3">{topCategory ? topCategory._id : 'No expenses yet'}</h3>
                            <p className="text-sm text-gray-400 mt-2">{topCategory ? formatCurrency(topCategory.total) : 'Start adding expenses'}</p>
                        </div>

                        {/* Average Monthly Expense */}
                        <div className="bg-gradient-to-br from-[oklch(21%_0.03_265)] to-[oklch(17%_0.025_265)] p-6 rounded-2xl border border-white/[0.07]">
                            <p className="text-sm text-gray-400">Average Monthly Expense</p>
                            <h3 className="text-xl font-bold mt-3">{formatCurrency(averageMonthlyExpense)}</h3>
                            <p className="text-sm text-gray-400 mt-2">Based on 12 months</p>
                        </div>

                        {/* Expense Rate */}
                        <div className="bg-gradient-to-br from-[oklch(21%_0.03_265)] to-[oklch(17%_0.025_265)] p-6 rounded-2xl border border-white/[0.07]">
                            <p className="text-sm text-gray-400">Income Spent</p>
                            <h3 className="text-xl font-bold mt-3">{expenseRate}%</h3>
                            <p className="text-sm text-gray-400 mt-2">Of your total income</p>
                        </div>

                        {/* Savings */}
                        <div className="bg-gradient-to-br from-[oklch(21%_0.03_265)] to-[oklch(17%_0.025_265)] p-6 rounded-2xl border border-white/[0.07]">
                            <p className="text-sm text-gray-400">Total Savings</p>
                            <h3 className="text-xl font-bold mt-3 text-emerald-400">{formatCurrency(dashboardData.balance)}</h3>
                            <p className="text-sm text-gray-400 mt-2">Income minus expenses</p>
                        </div>
                    </div>
                </div>

                {/*Charts*/}
                <div className='grid grid-cols-1 xl:grid-cols-2 gap-6 mt-6'>
                    {/*Income vs Expense*/}
                    <div className='w-full min-w-0'>
                        <div className="bg-gradient-to-br from-[oklch(21%_0.03_265)] to-[oklch(17%_0.025_265)] p-6 rounded-2xl border border-white/[0.07]">
                            <h2 className="text-lg font-semibold mb-1">Monthly Income vs Expenses</h2>
                            <p className="text-sm text-gray-400 mb-6">Compare your income and spendings throughout the year.</p>

                            <div className="h-80">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={dashboardData.monthlyCashFlow}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="#ffffff15" />
                                        <XAxis dataKey="month" stroke="#9ca3af" />
                                        <YAxis stroke="#9ca3af" tickFormatter={(value) => `₹${value}`} />

                                        <Tooltip
                                            formatter={(value) => formatCurrency(value)}
                                            contentStyle={{
                                                backgroundColor: '#1e293b',
                                                border: '1px solid #334155',
                                                borderRadius: '12px'
                                            }}
                                        />

                                        <Legend />

                                        <Bar
                                            dataKey="income"
                                            name="Income"
                                            fill="#34d399"
                                            radius={[5, 5, 0, 0]}
                                        />
                                        <Bar
                                            dataKey="expenses"
                                            name="Expenses"
                                            fill="#fb7185"
                                            radius={[5, 5, 0, 0]}
                                        />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </div>

                    {/*Spending Breakdown*/}
                    <div className="bg-gradient-to-br from-[oklch(21%_0.03_265)] to-[oklch(17%_0.025_265)] p-6 rounded-2xl border border-white/[0.07]">
                        <h2 className="text-lg font-semibold mb-1">Spending by Category</h2>
                        <p className="text-sm text-gray-400 mb-6">Understand where your money is going.</p>
                        {dashboardData.categoryBreakdown.length === 0 ? (
                            <p className="text-gray-400 text-center py-12">No expense data available yet.</p>
                        ) : (
                            <div className="h-80">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart
                                        data={dashboardData.categoryBreakdown}
                                        layout="vertical"
                                        margin={{ left: 20, right: 30 }}
                                    >
                                        <CartesianGrid strokeDasharray="3 3" stroke="#ffffff15" />
                                        <XAxis type="number" stroke="#9ca3af" tickFormatter={(value) => `₹${value}`}/>
                                        <YAxis type="category" dataKey="_id" stroke="#9ca3af" width={100} />

                                        <Tooltip
                                            formatter={(value) => formatCurrency(value)}
                                            contentStyle={{
                                                backgroundColor: '#1e293b',
                                                border: '1px solid #334155',
                                                borderRadius: '12px'
                                            }}
                                        />

                                        <Bar
                                            dataKey="total"
                                            name="Expenses"
                                            radius={[0, 5, 5, 0]}
                                        >
                                            {dashboardData.categoryBreakdown.map((item, index) => (
                                            <Cell
                                                key={item._id}
                                                fill={[
                                                    '#34d399',
                                                    '#60a5fa',
                                                    '#f472b6',
                                                    '#fbbf24',
                                                    '#a78bfa',
                                                    '#fb7185'
                                                ][index % 6]}
                                            />
                                            ))}
                                        </Bar>
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        )}
                    </div>
                </div>    
        </main>
    );
};

export default Analytics;