import { Bell, CalendarDays, Wallet, TrendingUp, TrendingDown } from 'lucide-react';
import Header from '../components/Header.jsx';
import SummaryCard from '../components/SummaryCard.jsx';
import CashFlowChart from '../components/CashFlowChart.jsx';
import SpendingBreakdown from '../components/SpendingBreakdown.jsx';
import RecentTransactions from '../components/RecentTransactions.jsx';

import {useState, useEffect } from 'react';
import API from '../services/api.js';


const Dashboard = () => {

    const [dashboardData, setDashboardData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [transactions, setTransactions] = useState([]);

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const[dashboardResponse, expenseResponse, incomeResponse] = await Promise.all([
                    API.get('/dashboard'),
                    API.get('/expenses'),
                    API.get('/income')
                ]);
                setDashboardData(dashboardResponse.data);

                //Transactions
                const expenseTransactions = expenseResponse.data.expenses.map(item => ({
                    ...item,
                    type: 'expense'
                }));
                const incomeTransactions = incomeResponse.data.incomes.map(item => ({
                    ...item,
                    type: 'income'
                }));
                const allTransactions = [...expenseTransactions, ...incomeTransactions];
                allTransactions.sort((a, b) => new Date(b.date) - new Date(a.date));
                setTransactions(allTransactions);
            }
            catch(error) {
                setError(error.response?.data?.message || 'Failed to load dashboard data.');
            }
            finally {
                setLoading(false);
            }
        };
        fetchDashboardData();
    }, []);

    const formatCurrency = (amount) => {
        return `₹${Number(amount || 0).toLocaleString('en-IN')}`;
    };

    //in case of errors
    if (loading) {
        return <p className="text-white p-8">Loading dashboard...</p>;
    }
    if (error) {
        return <p className="text-red-400 p-8">{error}</p>;
    }

    return (
        <main className='flex-1 min-h-screen bg-[oklch(14%_0.025_265)] text-white p-8 sm:p-6 lg:p-8'>

            {/*Top Header*/}
            <Header />
            
            {/*Summary Cards*/}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                <SummaryCard
                    title="Total Balance"
                    amount={formatCurrency(dashboardData.balance)}
                    icon={Wallet}
                    color="text-blue-400 bg-blue-400/10"
                />
                <SummaryCard
                    title="Total Income"
                    amount={formatCurrency(dashboardData.totalIncome)}
                    icon={TrendingUp}
                    color="text-emerald-400 bg-emerald-400/10"
                />
                <SummaryCard
                    title="Total Expenses"
                    amount={formatCurrency(dashboardData.totalExpense)}
                    icon={TrendingDown}
                    color="text-rose-400 bg-rose-400/10"
                />
            </div>


            {/* Charts Section */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 mt-6">

                {/* Cash Flow */}
                <div className="xl:col-span-2">
                    <CashFlowChart data={dashboardData.monthlyCashFlow} />
                </div>

                {/* Spending Breakdown */}
                <SpendingBreakdown dashboardData={dashboardData} formatCurrency={formatCurrency} />
            </div>

            {/*Bottom Section*/}
            <div className='grid grid-cols-1 xl:grid-cols-2 gap-5 mt-6'>

                {/*Recent Transactions*/}
                <RecentTransactions transactions={transactions} formatCurrency={formatCurrency}/>
            </div>
        </main>
    );
};

export default Dashboard;