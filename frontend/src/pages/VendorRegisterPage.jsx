import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Store, ShieldCheck, Zap, Globe, ArrowRight, CheckCircle2 } from 'lucide-react';

const VendorRegisterPage = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [brandName, setBrandName] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const { data } = await axios.post('http://localhost:5000/api/users', {
                name,
                email,
                password,
                role: 'vendor',
                brandName // Backend needs to handle this or associated Vendor model
            });

            login(data);
            navigate('/vendor/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-white flex flex-col lg:flex-row">
            {/* Left Side - Content/Value Prop */}
            <div className="lg:w-1/2 bg-dark p-12 lg:p-20 flex flex-col justify-between text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full -mr-48 -mt-48 blur-3xl"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/10 rounded-full -ml-32 -mb-32 blur-3xl"></div>

                <Link to="/" className="flex items-center space-x-2 relative z-10">
                    <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
                        <Store className="text-white w-6 h-6" />
                    </div>
                    <span className="text-2xl font-display font-bold">jasee<span className="text-primary">.vendor</span></span>
                </Link>

                <div className="relative z-10 space-y-12">
                    <div>
                        <h1 className="text-5xl font-display font-bold leading-tight mb-6">
                            Start selling to <br />
                            <span className="text-primary underline decoration-white/20 underline-offset-8">millions</span> is just a <br />
                            few clicks away.
                        </h1>
                        <p className="text-gray-400 text-lg max-w-md">Join Sri Lanka's fastest growing premium marketplace and take your business to the next level.</p>
                    </div>

                    <div className="space-y-6">
                        {[
                            { title: 'Zero Listing Fees', desc: 'List as many products as you want for free.', icon: Zap },
                            { title: 'Secure Payments', desc: 'Daily payouts directly to your bank account.', icon: ShieldCheck },
                            { title: 'Local to Global', desc: 'Reach customers across the entire island.', icon: Globe }
                        ].map((feature, i) => (
                            <div key={i} className="flex items-start space-x-4">
                                <div className="p-3 bg-white/5 border border-white/10 rounded-xl">
                                    <feature.icon className="w-5 h-5 text-primary" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-sm text-white">{feature.title}</h3>
                                    <p className="text-xs text-gray-400">{feature.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="relative z-10 pt-12 border-t border-white/10">
                    <div className="flex items-center space-x-4">
                        <div className="flex -space-x-2">
                            {[1, 2, 3].map(i => (
                                <img key={i} src={`https://i.pravatar.cc/100?img=${i + 10}`} className="w-8 h-8 rounded-full border-2 border-dark" alt="" />
                            ))}
                        </div>
                        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Joined by 1200+ local sellers</p>
                    </div>
                </div>
            </div>

            {/* Right Side - Form */}
            <div className="lg:w-1/2 p-12 lg:p-24 flex items-center justify-center bg-gray-50/50">
                <div className="w-full max-w-md">
                    <div className="mb-10">
                        <h2 className="text-3xl font-display font-bold text-dark mb-2">Create Seller Account</h2>
                        <p className="text-gray-500 font-medium">Provide your details to start the onboarding process.</p>
                    </div>

                    {error && (
                        <div className="bg-red-50 text-red-500 p-4 rounded-2xl mb-8 flex items-center space-x-3 border border-red-100 animate-shake">
                            <ShieldCheck className="w-5 h-5 flex-shrink-0" />
                            <span className="text-sm font-bold">{error}</span>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Full Name</label>
                            <input
                                required
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full px-6 py-4 bg-white border border-gray-100 rounded-2xl outline-none focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all font-medium"
                                placeholder="Enter your full name"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Brand/Store Name</label>
                            <input
                                required
                                value={brandName}
                                onChange={(e) => setBrandName(e.target.value)}
                                className="w-full px-6 py-4 bg-white border border-gray-100 rounded-2xl outline-none focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all font-medium"
                                placeholder="e.g. My Awesome Shop"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Business Email</label>
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full px-6 py-4 bg-white border border-gray-100 rounded-2xl outline-none focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all font-medium"
                                placeholder="name@company.com"
                            />
                        </div>

                        <div className="space-y-2 relative">
                            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Password</label>
                            <input
                                type="password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full px-6 py-4 bg-white border border-gray-100 rounded-2xl outline-none focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all font-medium"
                                placeholder="Min. 8 characters"
                            />
                        </div>

                        <div className="pt-2">
                            <button
                                disabled={loading}
                                className="w-full py-4 bg-primary text-white rounded-2xl font-bold flex items-center justify-center space-x-2 shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 disabled:scale-100 group"
                            >
                                <span>{loading ? 'Creating Account...' : 'Continue to Dashboard'}</span>
                                <ArrowRight className={`w-5 h-5 ${loading ? 'hidden' : 'group-hover:translate-x-1'} transition-transform`} />
                            </button>
                        </div>
                    </form>

                    <div className="mt-10 pt-10 border-t border-gray-100 text-center">
                        <p className="text-gray-500 font-medium">
                            Already have a seller account? {' '}
                            <Link to="/login" className="text-primary font-bold hover:underline">Login here</Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default VendorRegisterPage;
