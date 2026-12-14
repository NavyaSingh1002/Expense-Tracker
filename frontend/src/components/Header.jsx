import {CalendarDays, Bell} from 'lucide-react';

const Header = () => {
  return (
    <div className='flex items-center justify-between mb-10'>
        <div>
            <h1 className='text-3xl font-bold'>Expenses</h1>
            <p className='text-[oklch(70%_0.015_260)] mt-2'>Manage and track your expenses.</p>
        </div>

        <div className='flex items-center gap-4'>
            <button className='p-3 rounded-xl bg-[oklch(22%_0.025_265)] hover:bg-[oklch(28%_0.025_265)]'>
                <CalendarDays size={20} />
            </button>
            <button className='p-3 rounded-xl bg-[oklch(22%_0.025_265)] hover:bg-[oklch(28%_0.025_265)]'>
                <Bell size={20} />
            </button>
        </div>
    </div>
  )
}

export default Header;
