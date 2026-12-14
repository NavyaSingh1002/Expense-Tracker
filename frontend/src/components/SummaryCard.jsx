const SummaryCard = ({ title, amount, icon: Icon, color, trend }) => {
    return (
        <div className="bg-gradient-to-br from-[oklch(21%_0.03_265)] to-[oklch(17%_0.025_265)] p-6 rounded-2xl border border-white/[0.07]">
            <div className="flex justify-between items-center">
                <div>
                    <p className="text-sm text-gray-400">{title}</p>
                    <h2 className="text-2xl font-bold mt-2">{amount}</h2>
                </div>

                <div className={`p-3 rounded-xl ${color}`}>
                    <Icon size={22} />
                </div>
            </div>
        </div>
    );
};

export default SummaryCard;