
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, Wallet } from 'lucide-react';
import API from '../services/api.js';

const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');

        try {
            const response = await API.post('/auth/register', {
                name,
                email,
                password
            });
            console.log(response.data);
            setMessage('Registration successful!');
        }
        catch (error) {
            console.log(error.response?.data);
            setMessage(
                error.response?.data?.message || 'Registration failed.'
            );
        }
        finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-[oklch(14%_0.025_265)] text-white p-4">
            <div className="w-full max-w-md bg-[oklch(20%_0.025_265)] border border-white/10 rounded-2xl p-8">

                <div className="flex items-center justify-center gap-2 mb-8">
                    <Wallet className="text-emerald-400" size={28} />
                    <h1 className="text-2xl font-bold">Expense Tracker</h1>
                </div>

                <h2 className="text-2xl font-semibold text-center">Create Account</h2>
                <p className="text-gray-400 text-center mt-2 mb-8">Start managing your finances today</p>

                <form onSubmit={handleRegister} className="space-y-5">

                    {/* Name */}
                    <div>
                        <label className="block text-sm mb-2">Name</label>
                        <div className="flex items-center gap-3 bg-[oklch(14%_0.025_265)] border border-white/10 rounded-xl px-4">
                            <User size={18} className="text-gray-400" />
                            <input
                                type="text"
                                placeholder="Enter your name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full bg-transparent py-3 outline-none"
                                required
                            />
                        </div>
                    </div>

                    {/* Email */}
                    <div>
                        <label className="block text-sm mb-2">Email</label>
                        <div className="flex items-center gap-3 bg-[oklch(14%_0.025_265)] border border-white/10 rounded-xl px-4">
                            <Mail size={18} className="text-gray-400" />
                            <input
                                type="email"
                                placeholder="Enter your email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full bg-transparent py-3 outline-none"
                                required
                            />
                        </div>
                    </div>

                    {/* Password */}
                    <div>
                        <label className="block text-sm mb-2">Password</label>
                        <div className="flex items-center gap-3 bg-[oklch(14%_0.025_265)] border border-white/10 rounded-xl px-4">
                            <Lock size={18} className="text-gray-400" />
                            <input
                                type="password"
                                placeholder="Create a password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full bg-transparent py-3 outline-none"
                                required
                                minLength={6}
                            />
                        </div>
                    </div>
                    <button type="submit" disabled={loading} className="w-full bg-emerald-500 hover:bg-emerald-400 disabled:opacity-60 text-white font-semibold py-3 rounded-xl transition-colors">{loading ? 'Creating account...' : 'Create Account'}</button>
                </form>

                {message && (
                    <p className="text-center text-sm mt-4 text-emerald-400">{message}</p>
                )}

                <p className="text-gray-400 text-sm text-center mt-6">Already have an account?{' '}
                    <Link to="/login" className="text-emerald-400 hover:text-emerald-300">Sign In</Link>
                </p>
            </div>
        </div>
    );
};

export default Register;
