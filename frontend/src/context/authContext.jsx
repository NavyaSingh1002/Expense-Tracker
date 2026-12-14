import { createContext, useState, useEffect } from 'react';
import API from '../services/api.js';

export const authContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchUser = async () => {
            const token = localStorage.getItem('token');

            if (!token) {
                setLoading(false);
                return;
            }

            try {
                const response = await API.get('/auth/profile');
                setUser(response.data.user);
            }
            catch (error) {
                localStorage.removeItem('token');
                setUser(null);
            } 
            finally {
                setLoading(false);
            }
        };

        fetchUser();
    }, []);

    const logout = () => {
        localStorage.removeItem('token');
        setUser(null);
    };

    return (
        <authContext.Provider value={{ user, setUser, logout, loading }}>{children}</authContext.Provider>
    );
};
