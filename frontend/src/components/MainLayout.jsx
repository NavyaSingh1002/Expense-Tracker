import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar.jsx';

const MainLayout = () => {
    return (
        <div className="min-h-screen bg-[oklch(14%_0.025_265)]">
            <Sidebar />

            <main className="ml-64 w-[calc(100%-16rem)] min-h-screen">
                <Outlet />
            </main>

        </div>
    );
};

export default MainLayout;
