import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import {
    LayoutDashboard,
    Package,
    Heart,
    Wallet,
    Settings,
    LogOut,
    ShoppingBag,
    TrendingUp,
    ChevronRight,
    Star
} from 'lucide-react';

const UserDashboard = () => {
    const { userInfo, logout } = useAuth();
    const navigate = useNavigate();
    const [stats, setStats] = useState({
        totalOrders: 12,
        wishlistItems: 5,
        walletBalance: 45000,
        rewardsPoints: 1250
    });
    const [recentOrders, setRecentOrders] = useState([
        { id: '#ORD-7721', date: 'Feb 24, 2024', status: 'Delivered', amount: 3500, items: 3 },
        { id: '#ORD-8812', date: 'Feb 20, 2024', status: 'Processing', amount: 12500, items: 1 },
        { id: '#ORD-9905', date: 'Feb 15, 2024', status: 'Shipped', amount: 4500, items: 2 },
    ]);

    useEffect(() => {
        if (window.lucide) window.lucide.createIcons();
    }, []);

    const handleSignOut = () => {
        logout();
        navigate('/login');
    };

    if (!userInfo) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="text-center">
                    <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                        <LogOut className="text-primary w-10 h-10" />
                    </div>
                    <h2 className="text-2xl font-bold text-dark mb-4">Access Denied</h2>
                    <p className="text-gray-500 mb-8">Please login to access your dashboard.</p>
                    <Link to="/login" className="px-8 py-3 bg-primary text-white rounded-2xl font-bold shadow-lg shadow-primary/20">Login Now</Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 flex">
            {/* Sidebar */}
            <aside className="w-72 bg-white border-r border-gray-100 p-8 flex flex-col h-screen sticky top-0">
                <div className="flex items-center space-x-3 mb-12">
                    <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
                        <LayoutDashboard className="text-white w-6 h-6" />
                    </div>
                    <div>
                        <span className="text-xl font-display font-bold text-dark">Buyer<span className="text-primary">Hub</span></span>
                    </div>
                </div>

                <nav className="flex-grow space-y-2">
                    <Link to="/dashboard" className="flex items-center space-x-4 px-6 py-4 bg-primary/10 text-primary rounded-2xl font-bold transition-all">
                        <LayoutDashboard className="w-5 h-5" />
                        <span>Dashboard</span>
                    </Link>
                    <Link to="/orders" className="flex items-center space-x-4 px-6 py-4 text-gray-400 hover:bg-gray-50 hover:text-dark rounded-2xl font-bold transition-all">
                        <ShoppingBag className="w-5 h-5" />
                        <span>My Orders</span>
                    </Link>
                    <Link to="/wishlist" className="flex items-center space-x-4 px-6 py-4 text-gray-400 hover:bg-gray-50 hover:text-dark rounded-2xl font-bold transition-all">
                        <Heart className="w-5 h-5" />
                        <span>My Wishlist</span>
                    </Link>
                    <Link to="/notifications" className="flex items-center space-x-4 px-6 py-4 text-gray-400 hover:bg-gray-50 hover:text-dark rounded-2xl font-bold transition-all">
                        <Bell className="w-5 h-5" />
                        <span>Notifications</span>
                    </Link>
                    <Link to="/profile" className="flex items-center space-x-4 px-6 py-4 text-gray-400 hover:bg-gray-50 hover:text-dark rounded-2xl font-bold transition-all">
                        <Settings className="w-5 h-5" />
                        <span>Account Settings</span>
                    </Link>
                </nav>

                <div className="mt-12">
                    <button onClick={handleSignOut} className="w-full py-4 bg-red-50 text-red-500 rounded-2xl font-bold hover:bg-red-500 hover:text-white transition-all flex items-center justify-center space-x-2">
                        <LogOut className="w-4 h-4" />
                        <span>Logout</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-grow p-10 overflow-y-auto">
                <header className="flex justify-between items-center mb-12">
                    <div>
                        <h1 className="text-4xl font-display font-bold text-dark">Welcome back, {userInfo.name.split(' ')[0]}! 👋</h1>
                        <p className="text-gray-400 font-medium tracking-tight">Here's what's happening with your account today.</p>
                    </div>
                    <Link to="/products" className="px-8 py-3 bg-dark text-white rounded-2xl font-bold hover:scale-105 transition-all shadow-xl shadow-dark/10">Shop Now</Link>
                </header>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
                    {[
                        { label: 'Total Orders', value: stats.totalOrders, icon: Package, color: 'text-blue-500', bg: 'bg-blue-50' },
                        { label: 'Wallet Balance', value: `Rs. ${stats.walletBalance}`, icon: Wallet, color: 'text-green-500', bg: 'bg-green-50' },
                        { label: 'Wishlist', value: stats.wishlistItems, icon: Heart, color: 'text-red-500', bg: 'bg-red-50' },
                        { label: 'Rewards', value: stats.rewardsPoints, icon: Star, color: 'text-yellow-500', bg: 'bg-yellow-50' },
                    ].map((stat, i) => (
                        <div key={i} className="bg-white p-8 rounded-[40px] shadow-sm border border-gray-100 hover:shadow-xl transition-all group">
                            <div className={`w-14 h-14 ${stat.bg} rounded-2xl flex items-center justify-center mb-6`}>
                                <stat.icon className={`${stat.color} w-6 h-6`} />
                            </div>
                            <h3 className="text-3xl font-display font-bold text-dark mb-1">{stat.value}</h3>
                            <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">{stat.label}</p>
                        </div>
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                    {/* Recent Orders */}
                    <div className="lg:col-span-2 bg-white rounded-[40px] p-10 shadow-sm border border-gray-100">
                        <div className="flex justify-between items-center mb-8">
                            <h3 className="text-2xl font-bold text-dark">Recent Orders</h3>
                            <Link to="/orders" className="text-primary font-bold hover:underline flex items-center text-sm">
                                View All <ChevronRight className="w-4 h-4 ml-1" />
                            </Link>
                        </div>
                        <div className="space-y-6">
                            {recentOrders.map((order, i) => (
                                <div key={i} className="flex items-center justify-between p-6 bg-gray-50 rounded-3xl border border-gray-100 hover:border-primary/20 transition-all cursor-pointer">
                                    <div className="flex items-center space-x-6">
                                        <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm">
                                            <Package className="text-dark w-6 h-6" />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-dark">{order.id}</h4>
                                            <p className="text-xs text-gray-400 font-bold">{order.date}</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="font-bold text-dark">Rs. {order.amount}</p>
                                        <span className={`text-[10px] font-bold uppercase tracking-widest ${order.status === 'Delivered' ? 'text-green-500' : 'text-primary'}`}>{order.status}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Quick Actions */}
                    <div className="space-y-8">
                        <div className="bg-dark rounded-[40px] p-10 text-white relative overflow-hidden group">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-primary opacity-20 rounded-full -mr-16 -mt-16 blur-3xl group-hover:opacity-30 transition-opacity"></div>
                            <h3 className="text-2xl font-bold mb-4 relative z-10">Premium Member</h3>
                            <p className="text-gray-400 text-sm mb-8 relative z-10">Unlock exclusive deals and priority shipping with Gold status.</p>
                            <button className="w-full py-4 bg-primary text-white rounded-2xl font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-all relative z-10">Upgrade Now</button>
                        </div>

                        <div className="bg-white rounded-[40px] p-10 shadow-sm border border-gray-100">
                            <h3 className="text-xl font-bold text-dark mb-6">Need Help?</h3>
                            <div className="space-y-4">
                                <button className="w-full py-4 text-left px-6 rounded-2xl bg-gray-50 font-bold text-sm text-gray-600 hover:bg-primary/5 hover:text-primary transition-all flex justify-between items-center group">
                                    <span>Track your package</span>
                                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </button>
                                <button className="w-full py-4 text-left px-6 rounded-2xl bg-gray-50 font-bold text-sm text-gray-600 hover:bg-primary/5 hover:text-primary transition-all flex justify-between items-center group">
                                    <span>Refund policy</span>
                                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </button>
                                <button className="w-full py-4 text-left px-6 rounded-2xl bg-gray-50 font-bold text-sm text-gray-600 hover:bg-primary/5 hover:text-primary transition-all flex justify-between items-center group">
                                    <span>Contact support</span>
                                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default UserDashboard;
