
import React from 'react';

const SpendingBreakdown = ({dashboardData, formatCurrency}) => {
    return (
        <div className="bg-gradient-to-br from-[oklch(21%_0.03_265)] to-[oklch(17%_0.025_265)] p-6 rounded-2xl border border-white/[0.07]">
            <h2 className="text-lg font-semibold mb-1">Spending Breakdown</h2>
            <p className="text-xs text-gray-400 mb-6">Where your money goes</p>

            {dashboardData.categoryBreakdown.length > 0 ? (
                dashboardData.categoryBreakdown.map((item, index) => {
                    const percent = dashboardData.totalExpense > 0 ? (item.total / dashboardData.totalExpense) * 100 : 0;
                    const colors = [
                        'bg-emerald-400',
                        'bg-blue-400',
                        'bg-purple-400',
                        'bg-amber-400',
                        'bg-pink-400'
                    ];

                    return (
                        <div key={item._id} className="mb-5">
                            <div className="flex justify-between text-sm mb-2">
                                <span className="text-gray-300">{item._id}</span>
                                <span className="text-white font-medium">{formatCurrency(item.total)}</span>
                            </div>

                            <div className="w-full h-2 bg-white/5 rounded-full">
                                <div
                                    className={`h-2 rounded-full ${colors[index % colors.length]}`}
                                    style={{ width: `${percent}%` }}
                                />
                            </div>
                        </div>
                    );
                })
            ) : (
                <p className="text-sm text-gray-400">No expense data available yet.</p>
            )}
        </div>
    );
};

export default SpendingBreakdown;
