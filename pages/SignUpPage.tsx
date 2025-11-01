import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { GoogleIcon, LogoIcon } from '../components/Icons';

const SignUpPage = () => {
    const navigate = useNavigate();

    const handleSignUp = (e: React.FormEvent) => {
        e.preventDefault();
        // Mock signup and navigate to dashboard
        navigate('/');
    };

    return (
        <div className="min-h-screen bg-dark-bg flex items-center justify-center p-4">
            <div className="w-full max-w-md">
                <div className="text-center mb-8">
                    <Link to="/" className="inline-flex items-center space-x-3">
                        <LogoIcon className="w-10 h-10 text-brand-secondary" />
                        <span className="text-3xl font-bold text-white">Sorat</span>
                    </Link>
                    <h2 className="mt-4 text-2xl font-bold text-white">Create your account</h2>
                </div>

                <div className="bg-dark-card border border-dark-border rounded-xl p-8 shadow-2xl">
                    <form onSubmit={handleSignUp} className="space-y-6">
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-slate-300">
                                Full Name
                            </label>
                            <div className="mt-1">
                                <input
                                    id="name"
                                    name="name"
                                    type="text"
                                    autoComplete="name"
                                    required
                                    className="appearance-none block w-full px-3 py-2 border border-dark-border rounded-md shadow-sm placeholder-slate-500 focus:outline-none focus:ring-brand-secondary focus:border-brand-secondary sm:text-sm bg-slate-800 text-white"
                                    placeholder="Alex Doe"
                                />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-slate-300">
                                Email address
                            </label>
                            <div className="mt-1">
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    autoComplete="email"
                                    required
                                    className="appearance-none block w-full px-3 py-2 border border-dark-border rounded-md shadow-sm placeholder-slate-500 focus:outline-none focus:ring-brand-secondary focus:border-brand-secondary sm:text-sm bg-slate-800 text-white"
                                    placeholder="you@example.com"
                                />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="password" className="block text-sm font-medium text-slate-300">
                                Password
                            </label>
                            <div className="mt-1">
                                <input
                                    id="password"
                                    name="password"
                                    type="password"
                                    autoComplete="new-password"
                                    required
                                    className="appearance-none block w-full px-3 py-2 border border-dark-border rounded-md shadow-sm placeholder-slate-500 focus:outline-none focus:ring-brand-secondary focus:border-brand-secondary sm:text-sm bg-slate-800 text-white"
                                    placeholder="••••••••"
                                />
                            </div>
                        </div>

                        <div>
                            <button
                                type="submit"
                                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-brand-primary hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-dark-card focus:ring-brand-secondary transition-colors"
                            >
                                Create Account
                            </button>
                        </div>
                    </form>

                    <div className="mt-6">
                        <div className="relative">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-dark-border" />
                            </div>
                            <div className="relative flex justify-center text-sm">
                                <span className="px-2 bg-dark-card text-slate-400">Or sign up with</span>
                            </div>
                        </div>

                        <div className="mt-6">
                            <button
                                onClick={handleSignUp}
                                className="w-full inline-flex justify-center py-2 px-4 border border-dark-border rounded-md shadow-sm bg-dark-card text-sm font-medium text-slate-300 hover:bg-slate-700 transition-colors"
                            >
                                <GoogleIcon className="w-5 h-5 mr-2" />
                                Google
                            </button>
                        </div>
                    </div>
                </div>
                <p className="mt-8 text-center text-sm text-slate-400">
                    Already have an account?{' '}
                    <Link to="/login" className="font-medium text-brand-secondary hover:text-blue-400">
                        Sign in
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default SignUpPage;
