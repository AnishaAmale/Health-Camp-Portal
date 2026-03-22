import React, { useState } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { loginUser } from '../services/api';
import { useAuth } from '../context/AuthContext';

const Login = () => {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const { login } = useAuth();
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            const res = await loginUser(formData);
            login(res.user, res.token);
            // Redirect to intended page or home
            const redirect = searchParams.get('redirect') || '/';
            navigate(redirect, { replace: true });
        } catch (err) {
            setError(err.message || 'Login failed. Please check your credentials.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 flex items-center justify-center">
            <div className="max-w-md w-full bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
                <div className="text-center mb-8">
                    <span className="text-3xl font-bold text-medical-600 tracking-tight">HealthCamp</span>
                    <h2 className="mt-4 text-2xl font-bold text-gray-900">Sign in to your account</h2>
                </div>

                {error && (
                    <div className="mb-4 p-3 bg-red-50 text-red-700 border border-red-200 rounded-lg text-sm text-center">
                        ⚠️ {error}
                    </div>
                )}

                <form className="space-y-6" onSubmit={handleSubmit}>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Email address</label>
                        <input
                            type="email" name="email" value={formData.email} onChange={handleChange}
                            required
                            autoComplete="off"
                            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-medical-500 focus:border-medical-500 outline-none"
                            placeholder=""
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                        <input
                            type="password" name="password" value={formData.password} onChange={handleChange}
                            required
                            autoComplete="current-password"
                            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-medical-500 focus:border-medical-500 outline-none"
                            placeholder=""
                        />
                    </div>

                    <div className="flex items-center justify-between">
                        <div className="flex items-center">
                            <input id="remember-me" type="checkbox" className="h-4 w-4 text-medical-600 focus:ring-medical-500 border-gray-300 rounded" />
                            <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-700">Remember me</label>
                        </div>
                        <div className="text-sm">
                            <a href="#" className="font-medium text-medical-600 hover:text-medical-500">Forgot password?</a>
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-medical-600 hover:bg-medical-700 disabled:opacity-60 text-white font-bold py-3 px-4 rounded-xl transition-colors shadow-md shadow-medical-500/30"
                    >
                        {loading ? 'Signing in...' : 'Sign In'}
                    </button>
                </form>

                <p className="mt-6 text-center text-sm text-gray-500">
                    Don't have an account?{' '}
                    <Link
                        to={`/register${searchParams.get('redirect') ? `?redirect=${searchParams.get('redirect')}` : ''}`}
                        className="font-medium text-medical-600 hover:underline"
                    >
                        Register here
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default Login;
