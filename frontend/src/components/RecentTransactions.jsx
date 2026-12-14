import { TrendingUp, TrendingDown } from 'lucide-react';

const RecentTransactions = ({transactions, formatCurrency}) => {
  return (
    <div className='bg-gradient-to-br from-[oklch(21%_0.03_265)] to-[oklch(17%_0.025_265)] p-6 rounded-xl border border-white/[0.07]'>
        <div className='flex justify-between items-center mb-6'>
            <div>
                <h2 className='text-lg font-semibold'>Recent Transactions</h2>
                <p className='text-xs text-gray-400 mt-1'>Your latest financial activity</p>
            </div>
            <button className='text-sm text-emerald-400 hover:text-emerald-300'>View All</button>
        </div>

        <div className="space-y-5">
            {transactions.length === 0 ? (
            <p className="text-sm text-gray-400 text-center py-6">No transactions found.</p>
            ) : (transactions.slice(0, 5).map((transaction) => (
            <div key={transaction._id} className="flex items-center justify-between">
                <div className="flex items-center gap-3">

                    <div className={`p-3 rounded-xl ${transaction.type === 'income' ? 'bg-emerald-400/10 text-emerald-400' : 'bg-rose-400/10 text-rose-400'}`}>
                        {transaction.type === 'income' ? <TrendingUp size={20} /> : <TrendingDown size={20} /> }
                    </div>

                    <div>
                        <p className="text-sm font-medium">{transaction.title}</p>
                        <p className="text-xs text-gray-400">
                            {transaction.category} · {new Date(transaction.date).toLocaleDateString('en-IN')}
                        </p>
                    </div>
                </div>

                <span className={`text-sm font-semibold ${transaction.type === 'income' ? 'text-emerald-400' : 'text-rose-400'}`}>
                    {transaction.type === 'income' ? '+' : '-'}
                    {formatCurrency(transaction.amount)}
                </span>
            </div>
            ))
            )}
        </div>
    </div>
  )
}

export default RecentTransactions;
