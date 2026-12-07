import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import axios from 'axios';
import {
    ShoppingCart,
    Search,
    User,
    Package,
    LayoutDashboard,
    Store,
    LogOut,
    ChevronDown,
    Bell,
    Moon,
    Sun,
    Heart
} from 'lucide-react';

const Navbar = () => {
    const { userInfo, logout } = useAuth();
    const { theme, toggleTheme } = useTheme();
    const [isOpen, setIsOpen] = useState(false);
    const [notifications, setNotifications] = useState([]);
    const [unreadCount, setUnreadCount] = useState(0);
    const [showNotifications, setShowNotifications] = useState(false);
    const [cartCount, setCartCount] = useState(0);
    const [wishlistCount, setWishlistCount] = useState(0);
    const [searchTerm, setSearchTerm] = useState('');
    const navigate = useNavigate();

    const updateCartCount = () => {
        const cartItems = JSON.parse(localStorage.getItem('cartItems') || '[]');
        const count = cartItems.reduce((acc, item) => acc + (Number(item.qty) || 0), 0);
        setCartCount(count);
    };

    useEffect(() => {
        updateCartCount();
        // Listen for storage changes (works for other tabs)
        window.addEventListener('storage', updateCartCount);
        // Custom interval to catch changes in same tab if not using events
        const interval = setInterval(updateCartCount, 1000);
        return () => {
            window.removeEventListener('storage', updateCartCount);
            clearInterval(interval);
        };
    }, []);

    const config = {
        headers: {
            Authorization: `Bearer ${userInfo?.token}`
        }
    };

    const fetchNotifications = async () => {
        if (!userInfo) return;
        try {
            const { data } = await axios.get('http://localhost:5000/api/notifications', config);
            setNotifications(data);
            setUnreadCount(data.filter(n => !n.isRead).length);
        } catch (error) {
            console.error('Error fetching notifications:', error);
        }
    };

    const fetchWishlistCount = async () => {
        if (!userInfo) return;
        try {
            const { data } = await axios.get('http://localhost:5000/api/wishlist', config);
            setWishlistCount(data.length);
        } catch (error) {
            console.error('Error fetching wishlist count:', error);
        }
    };

    const markAsRead = async (id) => {
        try {
            await axios.put(`http://localhost:5000/api/notifications/${id}/read`, {}, config);
            fetchNotifications();
        } catch (error) {
            console.error('Error marking as read:', error);
        }
    };

    useEffect(() => {
        if (userInfo) {
            fetchNotifications();
            fetchWishlistCount();
            const interval = setInterval(() => {
                fetchNotifications();
                fetchWishlistCount();
            }, 60000);
            return () => clearInterval(interval);
        }
    }, [userInfo]);

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchTerm.trim()) {
            navigate(`/products?search=${encodeURIComponent(searchTerm.trim())}`);
            setSearchTerm('');
        }
    };

    return (
        <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-100">
            <div className="container mx-auto px-4 py-3 flex items-center justify-between">
                {/* Logo */}
                <Link to="/" className="flex items-center space-x-2">
                    <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
                        <ShoppingCart className="text-white w-6 h-6" />
                    </div>
                    <span className="text-2xl font-display font-bold tracking-tight text-dark">
                        jasee<span className="text-primary">.buy</span>
                    </span>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center space-x-8">
                    <Link to="/" className="font-medium text-gray-600 hover:text-primary transition-colors">Home</Link>
                    <Link to="/products" className="font-medium text-gray-600 hover:text-primary transition-colors">Categories</Link>
                    <Link to="/about" className="font-medium text-gray-600 hover:text-primary transition-colors">About</Link>
                    <Link to="/contact" className="font-medium text-gray-600 hover:text-primary transition-colors">Contact</Link>
                </div>

                {/* Search & Actions */}
                <div className="flex items-center space-x-6">
                    <form onSubmit={handleSearch} className="hidden lg:flex items-center bg-gray-50 border border-gray-200 rounded-full px-5 py-2 w-[320px] focus-within:w-[450px] focus-within:border-primary/50 focus-within:bg-white focus-within:shadow-xl focus-within:shadow-primary/10 transition-all duration-500 group relative">
                        <Search className="w-5 h-5 text-gray-400 group-focus-within:text-primary transition-colors" />
                        <input
                            type="text"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder="Search products, brands..."
                            className="bg-transparent border-none focus:outline-none focus:ring-0 text-sm ml-3 w-full font-medium text-dark placeholder:text-gray-400"
                        />
                        <button type="submit" className="absolute right-1.5 w-9 h-9 flex items-center justify-center bg-primary hover:bg-black text-white rounded-full opacity-0 translate-x-2 group-focus-within:opacity-100 group-focus-within:translate-x-0 transition-all duration-300 shadow-md">
                            <Search className="w-4 h-4" />
                        </button>
                    </form>

                    <button
                        onClick={toggleTheme}
                        className="p-2 text-gray-500 hover:text-primary hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-all"
                        aria-label="Toggle Dark Mode"
                    >
                        {theme === 'dark' ? <Sun className="w-6 h-6" /> : <Moon className="w-6 h-6" />}
                    </button>

                    {userInfo && (
                        <div className="relative">
                            <button
                                onClick={() => setShowNotifications(!showNotifications)}
                                className="relative p-2 text-dark hover:text-primary transition-colors group"
                            >
                                <Bell className="w-6 h-6" strokeWidth={2.5} />
                                {unreadCount > 0 && (
                                    <span className="absolute top-1 right-1 bg-red-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center border-2 border-white">
                                        {unreadCount}
                                    </span>
                                )}
                            </button>

                            {/* Notification Dropdown */}
                            {showNotifications && (
                                <div className="absolute right-0 mt-4 w-80 bg-white rounded-3xl shadow-2xl border border-gray-100 z-[70] overflow-hidden animate-in fade-in slide-in-from-top-4 duration-300">
                                    <div className="p-5 border-b border-gray-50 flex justify-between items-center bg-gray-50/50">
                                        <h4 className="font-bold text-dark text-sm">Notifications</h4>
                                        {unreadCount > 0 && <span className="text-[10px] font-bold text-primary uppercase tracking-widest">{unreadCount} New</span>}
                                    </div>
                                    <div className="max-h-80 overflow-y-auto custom-scrollbar">
                                        {notifications.length === 0 ? (
                                            <div className="p-8 text-center">
                                                <p className="text-gray-400 text-xs font-medium">No new alerts.</p>
                                            </div>
                                        ) : (
                                            notifications.map(n => (
                                                <div
                                                    key={n._id}
                                                    onClick={() => !n.isRead && markAsRead(n._id)}
                                                    className={`p-5 border-b border-gray-50 hover:bg-gray-50 transition-colors cursor-pointer relative ${!n.isRead ? 'bg-primary/5' : ''}`}
                                                >
                                                    {!n.isRead && <div className="absolute left-2 top-1/2 -translate-y-1/2 w-1 h-1 bg-primary rounded-full"></div>}
                                                    <h5 className="font-bold text-xs text-dark mb-1">{n.title}</h5>
                                                    <p className="text-[11px] text-gray-500 leading-snug line-clamp-2">{n.message}</p>
                                                    <span className="text-[9px] text-gray-400 mt-2 block font-medium">
                                                        {new Date(n.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                    </span>
                                                </div>
                                            ))
                                        )}
                                    </div>
                                    <Link to="/notifications" onClick={() => setShowNotifications(false)} className="p-4 border-t border-gray-50 text-center block text-xs font-bold text-primary hover:bg-gray-50 uppercase tracking-widest transition-colors">
                                        View All Notifications
                                    </Link>
                                </div>
                            )}
                        </div>
                    )}

                    <Link to="/wishlist" className="relative p-2 text-dark hover:text-red-500 transition-colors group">
                        <Heart className="w-6 h-6" strokeWidth={2.5} />
                        {wishlistCount > 0 && (
                            <span className="absolute top-0 right-0 bg-red-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center border-2 border-white">
                                {wishlistCount}
                            </span>
                        )}
                    </Link>

                    <Link to="/cart" className="relative p-2 text-dark hover:text-primary transition-colors group">
                        <ShoppingCart className="w-6 h-6" strokeWidth={2.5} />
                        {cartCount > 0 && (
                            <span className="absolute top-0 right-0 bg-secondary text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center border-2 border-white">
                                {cartCount}
                            </span>
                        )}
                    </Link>

                    {userInfo ? (
                        <div className="relative group">
                            <button className="flex items-center space-x-2 p-1 rounded-full border border-gray-100 hover:bg-gray-50 transition-all">
                                <img src={userInfo.avatar || 'https://www.gravatar.com/avatar/00000000000000000000000000000000?d=mp&f=y'} alt="User" className="w-9 h-9 rounded-full border-2 border-primary/20" />
                                <div className="hidden sm:block text-left">
                                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-none">Account</p>
                                    <p className="text-sm font-bold text-dark">{userInfo.name.split(' ')[0]}</p>
                                </div>
                                <ChevronDown className="w-4 h-4 text-gray-400 group-hover:rotate-180 transition-transform" />
                            </button>

                            {/* Dropdown Menu */}
                            <div className="absolute right-0 mt-2 w-56 bg-white rounded-3xl shadow-2xl border border-gray-100 py-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all transform origin-top-right scale-95 group-hover:scale-100 z-[60]">
                                <div className="px-6 py-3 border-b border-gray-50 mb-2">
                                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Signed in as</p>
                                    <p className="text-sm font-bold text-dark truncate">{userInfo.email}</p>
                                </div>
                                <Link to="/profile" className="flex items-center space-x-3 px-6 py-3 hover:bg-gray-50 text-gray-600 hover:text-primary transition-colors">
                                    <User className="w-4 h-4" />
                                    <span className="text-sm font-bold">My Profile</span>
                                </Link>
                                <Link to="/orders" className="flex items-center space-x-3 px-6 py-3 hover:bg-gray-50 text-gray-600 hover:text-primary transition-colors">
                                    <Package className="w-4 h-4" />
                                    <span className="text-sm font-bold">My Orders</span>
                                </Link>
                                <Link to="/wishlist" className="flex items-center space-x-3 px-6 py-3 hover:bg-gray-50 text-gray-600 hover:text-red-500 transition-colors">
                                    <Heart className="w-4 h-4" />
                                    <span className="text-sm font-bold">My Wishlist</span>
                                </Link>
                                {userInfo.role === 'admin' && (
                                    <Link to="/admin/dashboard" className="flex items-center space-x-3 px-6 py-3 hover:bg-gray-50 text-secondary transition-colors">
                                        <LayoutDashboard className="w-4 h-4" />
                                        <span className="text-sm font-bold">Admin Panel</span>
                                    </Link>
                                )}
                                {userInfo.role === 'vendor' && (
                                    <Link to="/vendor/dashboard" className="flex items-center space-x-3 px-6 py-3 hover:bg-gray-50 text-secondary transition-colors">
                                        <Store className="w-4 h-4" />
                                        <span className="text-sm font-bold">Vendor Panel</span>
                                    </Link>
                                )}
                                {userInfo.role === 'user' && (
                                    <Link to="/dashboard" className="flex items-center space-x-3 px-6 py-3 hover:bg-gray-50 text-secondary transition-colors">
                                        <LayoutDashboard className="w-4 h-4" />
                                        <span className="text-sm font-bold">My Dashboard</span>
                                    </Link>
                                )}
                                <div className="border-t border-gray-50 mt-2 pt-2">
                                    <button onClick={logout} className="flex items-center space-x-3 px-6 py-3 w-full text-left hover:bg-red-50 text-gray-400 hover:text-red-500 transition-colors">
                                        <LogOut className="w-4 h-4" />
                                        <span className="text-sm font-bold">Logout</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <Link to="/login" className="px-6 py-2.5 bg-dark text-white rounded-full font-bold text-sm shadow-xl shadow-dark/20 hover:scale-105 active:scale-95 transition-all">
                            Login
                        </Link>
                    )}
                </div>
            </div>

            {/* Mobile Nav would be here */}
        </nav>
    );
};

export default Navbar;
