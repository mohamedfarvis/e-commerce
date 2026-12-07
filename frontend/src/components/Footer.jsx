import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import {
    ShoppingCart,
    Facebook,
    Twitter,
    Instagram,
    Linkedin,
    CheckCircle2,
    AlertCircle,
    Loader2
} from 'lucide-react';

const Footer = () => {
    const [email, setEmail] = useState('');
    const [status, setStatus] = useState('idle'); // idle, loading, success, error
    const [message, setMessage] = useState('');

    const handleSubscribe = async (e) => {
        e.preventDefault();
        if (!email) return;

        setStatus('loading');
        try {
            const { data } = await axios.post('http://localhost:5000/api/subscribers', { email });
            setStatus('success');
            setMessage(data.message);
            setEmail('');
            setTimeout(() => setStatus('idle'), 5000);
        } catch (error) {
            setStatus('error');
            setMessage(error.response?.data?.message || 'Something went wrong. Please try again.');
            setTimeout(() => setStatus('idle'), 5000);
        }
    };
    const SocialIcon = ({ name }) => {
        switch (name) {
            case 'facebook': return <Facebook className="w-5 h-5" />;
            case 'twitter': return <Twitter className="w-5 h-5" />;
            case 'instagram': return <Instagram className="w-5 h-5" />;
            case 'linkedin': return <Linkedin className="w-5 h-5" />;
            default: return null;
        }
    };

    return (
        <footer className="bg-dark text-white pt-20 pb-10">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Brand Info */}
                    <div className="space-y-6">
                        <div className="flex items-center space-x-2">
                            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                                <ShoppingCart className="text-white w-5 h-5" />
                            </div>
                            <span className="text-xl font-display font-bold tracking-tight">
                                jasee<span className="text-primary">.buy</span>
                            </span>
                        </div>
                        <p className="text-gray-400 leading-relaxed">
                            Experience the future of e-commerce with Jasee.buy. The most premium multi-vendor marketplace for quality and trust.
                        </p>
                        <div className="flex space-x-4">
                            {[
                                { name: 'facebook', url: 'https://www.facebook.com/share/17CDEKs4v3/' },
                                { name: 'twitter', url: '#' },
                                { name: 'instagram', url: 'https://www.instagram.com/mohamed_farvis20?igsh=MTN4bHFsMHg0cmY2Mg==' },
                                { name: 'linkedin', url: 'https://www.linkedin.com/in/mohamed-farvis-3388b63a6' }
                            ].map(social => (
                                <a
                                    key={social.name}
                                    href={social.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center hover:bg-primary transition-colors"
                                >
                                    <SocialIcon name={social.name} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-bold mb-6">Quick Links</h4>
                        <ul className="space-y-4 text-gray-400">
                            <li><Link to="/about" className="hover:text-primary transition-colors">About Us</Link></li>
                            <li><Link to="/products" className="hover:text-primary transition-colors">Shop All</Link></li>
                            <li><Link to="/new-arrivals" className="hover:text-primary transition-colors">New Arrivals</Link></li>
                            <li><Link to="/contact" className="hover:text-primary transition-colors">Contact Us</Link></li>
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h4 className="text-lg font-bold mb-6">Support</h4>
                        <ul className="space-y-4 text-gray-400">
                            <li><Link to="/orders" className="hover:text-primary transition-colors">Track Order</Link></li>
                            <li><Link to="/return-policy" className="hover:text-primary transition-colors">Return Policy</Link></li>
                            <li><Link to="/contact" className="hover:text-primary transition-colors">Contact Us</Link></li>
                            <li><Link to="/about" className="hover:text-primary transition-colors">Help Center</Link></li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h4 className="text-lg font-bold mb-6">Stay Updated</h4>
                        <p className="text-gray-400 mb-6 font-medium">Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.</p>

                        <form onSubmit={handleSubscribe} className="relative">
                            <div className="flex">
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="Enter your email"
                                    className="bg-white/5 border border-white/10 rounded-l-2xl px-6 py-4 w-full focus:outline-none focus:border-primary transition-all font-medium text-sm"
                                    required
                                    disabled={status === 'loading'}
                                />
                                <button
                                    type="submit"
                                    disabled={status === 'loading'}
                                    className="bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-r-2xl font-bold transition-all flex items-center justify-center min-w-[100px]"
                                >
                                    {status === 'loading' ? (
                                        <Loader2 className="w-5 h-5 animate-spin" />
                                    ) : 'Join'}
                                </button>
                            </div>

                            {status === 'success' && (
                                <div className="absolute top-full left-0 mt-4 flex items-center space-x-2 text-primary bg-primary/10 px-4 py-2 rounded-xl border border-primary/20 animate-in fade-in slide-in-from-top-2">
                                    <CheckCircle2 className="w-4 h-4" />
                                    <span className="text-xs font-bold">{message}</span>
                                </div>
                            )}

                            {status === 'error' && (
                                <div className="absolute top-full left-0 mt-4 flex items-center space-x-2 text-red-500 bg-red-500/10 px-4 py-2 rounded-xl border border-red-500/20 animate-in fade-in slide-in-from-top-2">
                                    <AlertCircle className="w-4 h-4" />
                                    <span className="text-xs font-bold">{message}</span>
                                </div>
                            )}
                        </form>
                    </div>
                </div>

                <div className="border-t border-white/5 pt-10 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-sm text-gray-500">
                    <p>&copy; 2024 Jasee.buy. All rights reserved.</p>
                    <div className="flex space-x-8">
                        <Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
                        <Link to="/terms-of-service" className="hover:text-white transition-colors">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
