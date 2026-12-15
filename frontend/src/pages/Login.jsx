import React from 'react';
import {useState, useContext} from 'react';
import {Link, useNavigate} from 'react-router-dom';
import {Mail, Lock, Wallet} from 'lucide-react';
import API from '../services/api.js';
import {authContext} from '../context/authContext.jsx';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');

    const {setUser} = useContext(authContext);
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        console.log('Login button clicked');
        setMessage('Logging in...');
        try {
            const response = await API.post('/auth/login', {
                email,
                password
            });
            localStorage.setItem('token', response.data.token);
            console.log('Logged in user:', response.data.user);
            setUser(response.data.user);
            navigate('/dashboard');
        }
        catch(error) {
            console.log(error);
            console.log(error.response?.data?.message || error.message || 'Login failed.');
        }
    };

    return (
        <div className='min-h-screen flex items-center justify-center bg-[oklch(14%_0.025_265)] text-white p-4'>
            <div className="w-full max-w-md bg-[oklch(20%_0.025_265)] border border-white/10 rounded-2xl p-8">
                <div className='flex items-center justify-center gap-2 mb-8'>
                    <Wallet className='text-emerald-400' size={28} />
                    <h1 className='text-2xl font-bold'>Expense tracker</h1>
                </div>
                
                <h2 className='text-2xl font-semibold text-center'>Welcome</h2>
                <p className='text-gray-400 text-center mt-2 mb-8'>Sign in to manage your finances</p>

                <form onSubmit={handleLogin} className='space-y-5'>
                    {/*Email*/}
                    <div>
                        <label className='block text-sm mb-2'>Email</label>
                        <div className="flex items-center gap-3 bg-[oklch(14%_0.025_265)] border border-white/10 rounded-xl px-4">
                            <Mail size={18} className='text-gray-400' />
                            <input 
                                type='email'
                                placeholder='Enter your email'
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className='w-full bg-transparent py-3 outline-none'
                            />
                        </div>
                    </div>
                    {/*Password*/}
                    <div>
                        <label className="block text-sm mb-2">Password</label>
                        <div className="flex items-center gap-3 bg-[oklch(14%_0.025_265)] border border-white/10 rounded-xl px-4">
                            <Lock size={18} className="text-gray-400" />
                            <input
                                type="password"
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full bg-transparent py-3 outline-none"
                            />
                        </div>
                    </div>
                    <button type='submit' className='w-full bg-emerald-500 hover:bg-emerald-400 text-white font-semibold py-3 rounded-xl transition-colors'>Sign In</button>
                    <p className="text-center text-sm mt-4 text-emerald-400">{message}</p>
                </form>

                {/*Signing up option*/}
                <p className='text-gray-400 text-sm text-center mt-6'>Don't have an account?{' '}
                    <Link to='/register' className='text-emerald-400 hover:text-emerald-300'>Sign Up</Link>
                </p>
            </div>
        </div>
    )
}

export default Login;
