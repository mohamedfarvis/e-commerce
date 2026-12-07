import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import {
    Check,
    ShoppingCart,
    UserPlus,
    Mail,
    Lock,
    Phone,
    User as UserIcon,
    Store
} from 'lucide-react';

const RegisterPage = () => {
    const { login } = useAuth();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        role: 'user',
        brandName: '', // Optional for vendors
        phoneNumber: '' // Required for approval notifications
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);


    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match');
            setLoading(false);
            return;
        }

        try {
            const { data } = await axios.post('http://localhost:5000/api/users', {
                name: formData.name,
                email: formData.email,
                password: formData.password,
                role: formData.role,
                phoneNumber: formData.phoneNumber,
                brandName: formData.role === 'vendor' ? formData.brandName : undefined
            });

            login(data);
            setShowSuccess(true);

            // Wait 2 seconds to show success message before redirecting
            setTimeout(() => {
                if (data.role === 'vendor') {
                    navigate('/vendor/dashboard');
                } else if (data.role === 'admin') {
                    navigate('/admin/dashboard');
                } else {
                    navigate('/dashboard');
                }
            }, 2000);

        } catch (err) {
            setError(err.response?.data?.message || 'Something went wrong during registration');
        } finally {
            setLoading(false);
        }
    };

    if (showSuccess) {
        return (
            <div className="min-h-[90vh] flex items-center justify-center p-4">
                <div className="max-w-md w-full bg-white rounded-[40px] p-12 shadow-2xl border border-gray-100 text-center animate-in zoom-in duration-500">
                    <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8 animate-bounce">
                        <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white">
                            <Check className="w-8 h-8" />
                        </div>
                    </div>
                    <h2 className="text-3xl font-display font-bold text-dark mb-4">Account successfully created</h2>
                    <p className="text-gray-500 font-medium leading-relaxed mb-8">
                        Welcome to <span className="text-primary font-bold">jasee.buy</span>, {formData.name.split(' ')[0]}! <br />
                        Your shopping journey starts now.
                    </p>
                    <div className="flex items-center justify-center space-x-3 text-primary">
                        <div className="w-5 h-5 border-2 border-primary/20 border-t-primary rounded-full animate-spin"></div>
                        <span className="font-bold text-sm">Redirecting to dashboard...</span>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-[90vh] flex items-center justify-center px-4 py-12">
            <div className="max-w-2xl w-full grid grid-cols-1 md:grid-cols-2 bg-white rounded-[40px] shadow-2xl overflow-hidden border border-gray-100">
                {/* Visual Side */}
                <div className="hidden md:flex bg-primary p-12 flex-col justify-between text-white relative h-full">
                    <div className="absolute top-0 right-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                    <div>
                        <div className="flex items-center space-x-2 mb-10">
                            <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center backdrop-blur-md">
                                <ShoppingCart className="text-white w-5 h-5" />
                            </div>
                            <span className="text-xl font-display font-bold">jasee.buy</span>
                        </div>
                        <h2 className="text-4xl font-display font-bold leading-tight mb-6">Start Your <br />Premium Journey.</h2>
                        <p className="text-white/70 font-medium leading-relaxed">
                            Join thousands of happy shoppers and vendors in the most trusted multi-vendor marketplace.
                        </p>
                    </div>
                    <div className="space-y-6 pb-4">
                        <div className="flex items-center space-x-4">
                            <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center backdrop-blur-md italic">✓</div>
                            <p className="font-bold text-sm">Verified Premium Vendors</p>
                        </div>
                        <div className="flex items-center space-x-4">
                            <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center backdrop-blur-md italic">✓</div>
                            <p className="font-bold text-sm">Secure Global Payments</p>
                        </div>
                    </div>
                </div>

                {/* Form Side */}
                <div className="p-10 md:p-12 overflow-y-auto max-h-[90vh] custom-scrollbar">
                    <div className="mb-10">
                        <h2 className="text-3xl font-display font-bold text-dark mb-2">Join Us</h2>
                        <p className="text-gray-400 font-medium">Create your account in seconds</p>
                    </div>

                    {error && (
                        <div className="bg-red-50 text-red-500 p-4 rounded-2xl text-xs font-bold border border-red-100 mb-6 animate-shake">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div className="grid grid-cols-2 gap-4">
                            <button
                                type="button"
                                onClick={() => setFormData({ ...formData, role: 'user' })}
                                className={`py-3 rounded-2xl text-xs font-bold uppercase tracking-widest transition-all ${formData.role === 'user' ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-gray-100 text-gray-400 hover:bg-gray-200'}`}
                            >
                                I'm a Buyer
                            </button>
                            <button
                                type="button"
                                onClick={() => setFormData({ ...formData, role: 'vendor' })}
                                className={`py-3 rounded-2xl text-xs font-bold uppercase tracking-widest transition-all ${formData.role === 'vendor' ? 'bg-secondary text-white shadow-lg shadow-secondary/20' : 'bg-gray-100 text-gray-400 hover:bg-gray-200'}`}
                            >
                                I'm a Vendor
                            </button>
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-gray-500 ml-1 mb-2 uppercase tracking-widest">Full Name</label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                className="w-full px-6 py-3.5 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:border-primary focus:bg-white transition-all text-dark font-medium"
                                placeholder="John Doe"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-gray-500 ml-1 mb-2 uppercase tracking-widest">Phone Number</label>
                            <input
                                type="tel"
                                name="phoneNumber"
                                value={formData.phoneNumber}
                                onChange={handleChange}
                                className="w-full px-6 py-3.5 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:border-primary focus:bg-white transition-all text-dark font-medium"
                                placeholder="071 234 5678"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-gray-500 ml-1 mb-2 uppercase tracking-widest">Email Address</label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                className="w-full px-6 py-3.5 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:border-primary focus:bg-white transition-all text-dark font-medium"
                                placeholder="name@example.com"
                                required
                            />
                        </div>

                        {formData.role === 'vendor' && (
                            <div className="animate-in fade-in slide-in-from-top-2 duration-300">
                                <label className="block text-xs font-bold text-gray-500 ml-1 mb-2 uppercase tracking-widest text-secondary">Store / Brand Name</label>
                                <input
                                    type="text"
                                    name="brandName"
                                    value={formData.brandName}
                                    onChange={handleChange}
                                    className="w-full px-6 py-3.5 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:border-secondary focus:bg-white transition-all text-dark font-medium"
                                    placeholder="My Premium Store"
                                    required={formData.role === 'vendor'}
                                />
                            </div>
                        )}

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-bold text-gray-500 ml-1 mb-2 uppercase tracking-widest">Password</label>
                                <input
                                    type="password"
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    className="w-full px-6 py-3.5 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:border-primary focus:bg-white transition-all text-dark font-medium"
                                    placeholder="••••••••"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-gray-500 ml-1 mb-2 uppercase tracking-widest">Confirm</label>
                                <input
                                    type="password"
                                    name="confirmPassword"
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    className="w-full px-6 py-3.5 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:border-primary focus:bg-white transition-all text-dark font-medium"
                                    placeholder="••••••••"
                                    required
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-4 bg-dark hover:bg-black text-white rounded-2xl font-bold shadow-xl shadow-dark/10 hover:shadow-dark/20 transition-all mt-4 disabled:opacity-50 flex items-center justify-center space-x-2"
                        >
                            {loading ? (
                                <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                            ) : (
                                <>
                                    <span>Create Account</span>
                                    <UserPlus className="w-5 h-5" />
                                </>
                            )}
                        </button>
                    </form>

                    <p className="text-center text-sm text-gray-500 font-medium mt-8">
                        Already joined? <Link to="/login" className="text-primary font-bold hover:underline">Sign In here</Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default RegisterPage;
