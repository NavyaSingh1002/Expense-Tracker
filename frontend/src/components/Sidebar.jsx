import { LayoutDashboard, ChartNoAxesCombined, Wallet, Receipt, ArrowLeftRight, LogOut } from 'lucide-react';
import { useContext } from 'react';
import { useNavigate, NavLink } from 'react-router-dom';
import { authContext } from '../context/authContext.jsx';


const Sidebar = () => {
  const {logout} = useContext(authContext);    //only need logout
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navLinkClass = ({isActive}) => 
    `flex items-center gap-3 p-3 rounded-xl transition-all ${
      isActive ? 'bg-[oklch(72%_0.17_160_/_0.15)] text-[oklch(72%_0.17_160)]'  : 'text-gray-400 hover:bg-white/5 hover:text-white'
  }`;

  return (
    <aside className="fixed top-0 left-0 w-16 sm:w-20 md:w-64 h-screen flex flex-col bg-[oklch(17%_0.025_265)] text-white p-2 sm:p-3 md:p-6 z-50">

        {/*Logo*/}
        <h1 className='text-2xl font-bold text-[oklch(72%_0.17_160)] mb-10'>Expense </h1>

        {/*Navigation*/}
        <nav className='flex-1 space-y-3'>
          <NavLink to="/dashboard" className={navLinkClass}>
              <LayoutDashboard size={20} />
              <span>Dashboard</span>
          </NavLink>

          <NavLink to="/analytics" className={navLinkClass}>
              <ChartNoAxesCombined size={20} />
              <span>Analytics</span>
          </NavLink>

          <NavLink to="/income" className={navLinkClass}>
              <Wallet size={20} />
              <span>Income</span>
          </NavLink>

          <NavLink to="/expenses" className={navLinkClass}>
              <Receipt size={20} />
              <span>Expenses</span>
          </NavLink>

          <NavLink to="/transactions" className={navLinkClass}>
              <ArrowLeftRight size={20} />
              <span>Transactions</span>
          </NavLink>
      </nav>

      {/*Logout*/}
      <div className="mt-auto pt-5 border-t border-white/10">
        <button onClick={handleLogout} className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-all duration-200">
          <LogOut size={20} />
          <span className="text-sm font-medium">Logout</span>
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;