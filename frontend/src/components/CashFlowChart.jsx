import {LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const CashFlowChart = ({data}) => {
    return (
        <div className="bg-gradient-to-br from-[oklch(21%_0.03_265)] to-[oklch(17%_0.025_265)] p-6 rounded-2xl border border-white/[0.07] h-full">            <h2 className='text-xl fot-semibold mb-6'>Cash Flow</h2>
            <ResponsiveContainer width='100%' height={300}>
                <LineChart data={data}>
                    <CartesianGrid strokeDasharray='3 3' stroke='#333' />
                    <XAxis dataKey='month' stroke='#999' />
                    <YAxis stroke='#999' />
                    <Tooltip />
                    <Line
                        type="monotone"
                        dataKey="income"
                        stroke="#34d399"
                        strokeWidth={3}
                    />

                    <Line
                        type="monotone"
                        dataKey="expenses"
                        stroke="#fb7185"
                        strokeWidth={3}
                    />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
};

export default CashFlowChart;
