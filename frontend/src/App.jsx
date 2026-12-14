import {BrowserRouter, Routes, Route} from 'react-router-dom';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';

import MainLayout from './components/MainLayout.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Expense from './pages/Expense.jsx';
import Income from './components/Income.jsx';
import Analytics from './pages/Analytics.jsx';
import Transactions from './pages/Transactions.jsx';

import ProtectedRoute from './components/ProtectedRoute.jsx';
import { AuthProvider } from './context/authContext.jsx';


const App = () => {
  return (
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            {/*Login*/}
            <Route path='/login' element={<Login />} />

            {/*Register*/}
            <Route path="/register" element={<Register />} />

              {/*Protected Routes */}
              <Route element={<ProtectedRoute />}>
                <Route element={<MainLayout />} >
                  <Route path="/dashboard" element={<Dashboard />} />
                  <Route path='/analytics' element={<Analytics />} />
                  <Route path='/transactions' element={<Transactions />} />
                  <Route path='/income' element={<Income />} />
                  <Route path='/expenses' element={<Expense />} />
                </Route>
              </Route>  

            {/*Default Route*/}
            <Route path='/' element={<Login />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
  );
};

export default App;