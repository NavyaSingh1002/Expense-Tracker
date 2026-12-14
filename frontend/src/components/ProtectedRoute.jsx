
import { Navigate, Outlet } from 'react-router-dom';
import { useContext } from 'react';
import { authContext } from '../context/authContext.jsx';

const ProtectedRoute = () => {
    const { user, loading } = useContext(authContext);  //taking only what we need, that is, user and loading

    if (loading) {
        return <div>Loading...</div>;
    }

    return user ? <Outlet /> : <Navigate to="/login" replace />;
};

export default ProtectedRoute;
