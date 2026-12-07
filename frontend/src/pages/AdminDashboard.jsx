import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import {
    LayoutDashboard,
    ShoppingBag,
    Package,
    Store,
    Users,
    CreditCard,
    Edit3,
    ShieldCheck,
    Bell,
    Calendar,
    Search,
    CheckCircle2,
    XCircle,
    TrendingUp,
    Clock,
    DollarSign,
    MoreVertical,
    LogOut,
    MessageSquare,
    Send
} from 'lucide-react';

const AdminLayout = ({ children, currentSection, setCurrentSection, notifications, unreadCount, showNotifications, setShowNotifications, markAsRead }) => {
    const { userInfo, logout } = useAuth();
    const navigate = useNavigate();

    const handleSignOut = () => {
        logout();
        navigate('/login');
    };

    const navItems = [
        { id: 'dashboard', name: 'Dashboard', icon: LayoutDashboard },
        { id: 'orders', name: 'Orders', icon: ShoppingBag },
        { id: 'products', name: 'Products', icon: Package },
        { id: 'vendors', name: 'Vendors', icon: Store },
        { id: 'customers', name: 'Customers', icon: Users },
        { id: 'transactions', name: 'Transactions', icon: CreditCard },
        { id: 'withdrawals', name: 'Withdraw Requests', icon: Clock },
        { id: 'cms', name: 'CMS Settings', icon: Edit3 },
    ];

    return (
        <div className="flex h-screen bg-gray-50 font-sans">
            {/* Sidebar */}
            <aside className="w-72 bg-dark text-white p-8 flex flex-col h-full sticky top-0 overflow-y-auto">
                <div className="flex items-center space-x-3 mb-12">
                    <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                        <ShieldCheck className="text-white w-6 h-6" />
                    </div>
                    <div>
                        <span className="text-xl font-display font-bold">Jasee<span className="text-primary">Admin</span></span>
                        <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest leading-none">Enterprise Panel</p>
                    </div>
                </div>

                <nav className="flex-grow space-y-2">
                    {navItems.map(item => (
                        <button
                            key={item.id}
                            onClick={() => setCurrentSection(item.id)}
                            className={`w-full flex items-center space-x-4 px-6 py-4 rounded-2xl font-bold transition-all ${currentSection === item.id ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}
                        >
                            <item.icon className="w-5 h-5" />
                            <span>{item.name}</span>
                        </button>
                    ))}
                </nav>

                <div className="mt-12 bg-white/5 rounded-3xl p-6 border border-white/5">
                    <div className="flex items-center space-x-3 mb-4">
                        <img src={`https://ui-avatars.com/api/?name=${userInfo?.name || 'Admin+User'}&background=00c853&color=fff`} alt="" className="w-10 h-10 rounded-full border-2 border-primary" />
                        <div>
                            <p className="text-xs font-bold">{userInfo?.name || 'Admin Jasee'}</p>
                            <p className="text-[10px] text-gray-500">Super Admin</p>
                        </div>
                    </div>
                    <button
                        onClick={handleSignOut}
                        className="w-full py-3 bg-red-500/10 text-red-500 rounded-xl text-xs font-bold hover:bg-red-500 hover:text-white transition-all flex items-center justify-center space-x-2"
                    >
                        <LogOut className="w-4 h-4" />
                        <span>Sign Out</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-grow overflow-y-auto p-10">
                <header className="flex justify-between items-center mb-12">
                    <div>
                        <h1 className="text-3xl font-display font-bold text-dark capitalize">{currentSection.replace('-', ' ')} Overview</h1>
                        <p className="text-gray-400 font-medium tracking-tight">Monitoring Jasee.buy marketplace performance</p>
                    </div>
                    <div className="flex space-x-4 relative">
                        <div className="relative">
                            <button
                                onClick={() => setShowNotifications(!showNotifications)}
                                className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-gray-400 shadow-sm border border-gray-100 hover:shadow-md transition-all relative"
                            >
                                <Bell className="w-5 h-5" />
                                {unreadCount > 0 && (
                                    <span className="absolute top-3 right-3 w-4 h-4 bg-red-500 text-[10px] text-white rounded-full border-2 border-white flex items-center justify-center font-bold">
                                        {unreadCount}
                                    </span>
                                )}
                            </button>

                            {/* Admin Notification Dropdown */}
                            {showNotifications && (
                                <div className="absolute right-0 mt-4 w-96 bg-white rounded-[32px] shadow-2xl border border-gray-100 z-50 overflow-hidden animate-in fade-in slide-in-from-top-4 duration-300">
                                    <div className="p-6 border-b border-gray-50 flex justify-between items-center bg-gray-50/50">
                                        <h4 className="font-bold text-dark">System Alerts</h4>
                                        <span className="text-[10px] font-bold text-primary uppercase tracking-widest">{unreadCount} New</span>
                                    </div>
                                    <div className="max-h-[400px] overflow-y-auto custom-scrollbar text-dark">
                                        {notifications.length === 0 ? (
                                            <div className="p-10 text-center text-gray-400">
                                                <p className="text-sm font-medium">No new alerts.</p>
                                            </div>
                                        ) : (
                                            notifications.map(n => (
                                                <div
                                                    key={n._id}
                                                    onClick={() => !n.isRead && markAsRead(n._id)}
                                                    className={`p-6 border-b border-gray-50 hover:bg-gray-50 transition-colors cursor-pointer relative ${!n.isRead ? 'bg-primary/5' : ''}`}
                                                >
                                                    {!n.isRead && <div className="absolute left-2 top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-primary rounded-full"></div>}
                                                    <div className="flex justify-between items-start mb-1">
                                                        <h5 className="font-bold text-sm">{n.title}</h5>
                                                        <span className="text-[10px] text-gray-400 font-medium">
                                                            {new Date(n.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                        </span>
                                                    </div>
                                                    <p className="text-xs text-gray-500 leading-relaxed">{n.message}</p>
                                                </div>
                                            ))
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>
                        <button className="px-6 py-3 bg-white border border-gray-100 rounded-2xl flex items-center space-x-3 shadow-sm hover:shadow-md transition-all">
                            <Calendar className="w-5 h-5 text-primary" />
                            <span className="font-bold text-sm text-dark">{new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                        </button>
                    </div>
                </header>
                {children}
            </main>
        </div>
    );
};

const AdminDashboard = () => {
    const { userInfo } = useAuth();
    const [currentSection, setCurrentSection] = useState('dashboard');
    const [stats, setStats] = useState(null);
    const [analytics, setAnalytics] = useState(null);
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [notifications, setNotifications] = useState([]);
    const [unreadCount, setUnreadCount] = useState(0);
    const [showNotifications, setShowNotifications] = useState(false);
    const [messageModal, setMessageModal] = useState({ isOpen: false, vendorId: null, vendorName: '', message: '' });
    const [newBanner, setNewBanner] = useState({ title: '', image: '', link: '', offerText: '', position: 'hero' });

    const apiBase = 'http://localhost:5000/api/admin';
    const config = {
        headers: {
            Authorization: `Bearer ${userInfo?.token}`
        }
    };

    const fetchNotifications = async () => {
        try {
            const { data } = await axios.get('http://localhost:5000/api/notifications', config);
            setNotifications(data);
            setUnreadCount(data.filter(n => !n.isRead).length);
        } catch (error) {
            console.error('Error fetching notifications:', error);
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
        fetchStats();
        fetchNotifications();
        const interval = setInterval(fetchNotifications, 60000);
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        fetchSectionData();
    }, [currentSection]);

    const fetchStats = async () => {
        try {
            const res = await axios.get(`${apiBase}/stats`, config);
            setStats(res.data);

            const analyticsRes = await axios.get(`${apiBase}/analytics`, config);
            setAnalytics(analyticsRes.data);
        } catch (error) {
            console.error('Error fetching stats:', error);
        }
    };

    const fetchSectionData = async () => {
        setLoading(true);
        try {
            let endpoint = '';
            switch (currentSection) {
                case 'products': endpoint = '/products'; break;
                case 'vendors': endpoint = '/vendors'; break;
                case 'orders': endpoint = '/orders'; break;
                case 'customers': endpoint = '/users'; break;
                case 'transactions': endpoint = '/transactions'; break;
                case 'withdrawals': endpoint = '/withdrawals'; break;
                case 'cms': endpoint = '/cms/banners'; break;
                default: break;
            }

            if (endpoint) {
                const res = await axios.get(`${apiBase}${endpoint}`, config);
                setData(res.data);
            }
        } catch (error) {
            console.error(`Error fetching ${currentSection}:`, error);
        } finally {
            setLoading(false);
        }
    };

    const handleUpdateStatus = async (type, id, status, extraData = {}) => {
        try {
            let endpoint = '';
            if (type === 'product') endpoint = `/products/${id}/status`;
            else if (type === 'vendor') endpoint = `/vendors/${id}/status`;
            else if (type === 'withdrawal') endpoint = `/withdrawals/${id}/status`;

            await axios.put(`${apiBase}${endpoint}`, { status, ...extraData }, config);
            fetchSectionData();
            fetchStats();
        } catch (error) {
            console.error(`Error updating ${type} status:`, error);
        }
    };

    const handleSendMessage = async () => {
        if (!messageModal.message.trim()) return;
        try {
            await axios.post(`${apiBase}/vendors/${messageModal.vendorId}/message`, { message: messageModal.message }, config);
            setMessageModal({ isOpen: false, vendorId: null, vendorName: '', message: '' });
            alert('Message sent successfully!');
        } catch (error) {
            console.error('Error sending message:', error);
            alert('Failed to send message.');
        }
    };

    const handleAddBanner = async (e) => {
        e.preventDefault();
        try {
            await axios.post(`${apiBase}/cms/banners`, newBanner, config);
            setNewBanner({ title: '', image: '', link: '', offerText: '', position: 'hero' });
            fetchSectionData();
        } catch (error) {
            console.error('Error adding banner:', error);
            alert('Failed to add banner');
        }
    };

    const handleDeleteBanner = async (id) => {
        if (!window.confirm("Are you sure you want to delete this banner?")) return;
        try {
            await axios.delete(`${apiBase}/cms/banners/${id}`, config);
            fetchSectionData();
        } catch (error) {
            console.error('Error deleting banner:', error);
        }
    };

    const renderOverview = () => {
        const maxRevenue = Math.max(...(analytics?.dailyRevenue?.map(d => d.revenue) || [100]), 100);

        return (
            <>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
                    {[
                        { label: 'Total Revenue', value: `Rs. ${stats?.totalRevenue || 0}`, icon: DollarSign, color: 'bg-primary', delta: '+12.5%' },
                        { label: 'Pending Orders', value: stats?.pendingOrders || 0, icon: Clock, color: 'bg-accent', delta: 'New' },
                        { label: 'Active Vendors', value: stats?.activeVendors || 0, icon: Store, color: 'bg-secondary', delta: '+3 new' },
                        { label: 'Total Users', value: stats?.totalUsers || 0, icon: Users, color: 'bg-purple-500', delta: '+142' },
                    ].map((stat, i) => (
                        <div key={i} className="bg-white p-8 rounded-[40px] shadow-sm border border-gray-100 relative overflow-hidden group hover:shadow-xl transition-all">
                            <div className={`absolute -top-4 -right-4 w-24 h-24 ${stat.color} opacity-5 rounded-full`}></div>
                            <div className="flex justify-between items-start mb-6">
                                <div className={`w-14 h-14 ${stat.color} rounded-2xl flex items-center justify-center shadow-lg shadow-${stat.color.split('-')[1]}/20`}>
                                    <stat.icon className="text-white w-6 h-6" />
                                </div>
                                <span className="text-[10px] font-bold text-green-500 uppercase tracking-widest">{stat.delta}</span>
                            </div>
                            <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-1">{stat.label}</p>
                            <h3 className="text-3xl font-display font-bold text-dark">{stat.value}</h3>
                        </div>
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                    <div className="lg:col-span-2 bg-white rounded-[40px] p-8 shadow-sm border border-gray-100">
                        <div className="flex justify-between items-center mb-10">
                            <h3 className="text-xl font-bold text-dark">Sales Analytics (Last 7 Days)</h3>
                            <span className="bg-primary/10 text-primary px-4 py-2 rounded-xl text-xs font-bold capitalize">Live Data</span>
                        </div>
                        <div className="h-64 flex items-end space-x-6">
                            {analytics?.dailyRevenue ? analytics.dailyRevenue.map((d, i) => {
                                const heightPercent = maxRevenue > 0 ? (d.revenue / maxRevenue) * 100 : 0;
                                return (
                                    <div key={i} className="flex-grow flex flex-col items-center group">
                                        <div
                                            className="w-full bg-primary/20 rounded-t-xl group-hover:bg-primary transition-all cursor-pointer relative"
                                            style={{ height: `${Math.max(heightPercent, 2)}%` }} // Minimum height to be visible
                                        >
                                            <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-dark text-white px-2 py-1 rounded text-[10px] font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                                                Rs. {d.revenue.toFixed(2)}
                                            </div>
                                        </div>
                                        <span className="text-[10px] font-bold text-gray-400 mt-4 uppercase">{d.day}</span>
                                    </div>
                                )
                            }) : (
                                <div className="w-full h-full flex items-center justify-center text-gray-400 font-bold text-sm">Loading Chart Data...</div>
                            )}
                        </div>
                    </div>

                    <div className="bg-white rounded-[40px] p-8 shadow-sm border border-gray-100">
                        <h3 className="text-xl font-bold text-dark mb-8">Sales by Category</h3>
                        <div className="space-y-6">
                            {analytics?.salesByCategory?.length > 0 ? analytics.salesByCategory.map((cat, i) => (
                                <div key={i} className="p-6 bg-gray-50 rounded-3xl border border-gray-100 relative overflow-hidden group">
                                    <div
                                        className="absolute top-0 left-0 h-full bg-primary/10 transition-all duration-1000 group-hover:bg-primary/20"
                                        style={{ width: `${Math.min((cat.value / (analytics.salesByCategory[0]?.value || 1)) * 100, 100)}%` }}
                                    ></div>
                                    <div className="flex justify-between items-center relative z-10">
                                        <span className="text-sm font-bold text-dark truncate max-w-[120px]">{cat.name}</span>
                                        <span className="text-primary text-sm font-bold whitespace-nowrap">Rs. {cat.value.toFixed(2)}</span>
                                    </div>
                                </div>
                            )) : (
                                <p className="text-gray-400 text-sm font-bold text-center py-10">No category data yet.</p>
                            )}
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mt-10">
                    {/* Recent Orders */}
                    <div className="bg-white rounded-[40px] p-8 shadow-sm border border-gray-100">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-xl font-bold text-dark">Recent Orders</h3>
                            <button onClick={() => setCurrentSection('orders')} className="text-primary text-xs font-bold hover:underline">View All</button>
                        </div>
                        <div className="space-y-4">
                            {analytics?.recentOrders?.length > 0 ? analytics.recentOrders.map(order => (
                                <div key={order._id} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl group hover:bg-white border border-transparent hover:border-gray-100 transition-all cursor-pointer">
                                    <div>
                                        <p className="text-sm font-bold text-dark">Order #{order._id.slice(-6)}</p>
                                        <p className="text-xs text-gray-400">{order.user?.name || 'Guest'} • {new Date(order.createdAt).toLocaleDateString()}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-sm font-bold text-primary mb-1">Rs. {order.totalPrice}</p>
                                        <span className={`text-[9px] uppercase tracking-widest font-bold px-2 py-1 rounded border ${order.status === 'delivered' ? 'bg-green-50 text-green-500 border-green-100' : 'bg-yellow-50 text-yellow-500 border-yellow-100'}`}>
                                            {order.status}
                                        </span>
                                    </div>
                                </div>
                            )) : <p className="text-gray-400 text-sm font-bold text-center">No orders found.</p>}
                        </div>
                    </div>

                    {/* Recent Users */}
                    <div className="bg-white rounded-[40px] p-8 shadow-sm border border-gray-100">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-xl font-bold text-dark">New Signups</h3>
                            <button onClick={() => setCurrentSection('customers')} className="text-primary text-xs font-bold hover:underline">View All</button>
                        </div>
                        <div className="space-y-4">
                            {analytics?.recentUsers?.length > 0 ? analytics.recentUsers.map(user => (
                                <div key={user._id} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-2xl group hover:bg-white border border-transparent hover:border-gray-100 transition-all cursor-pointer">
                                    <div className="w-10 h-10 rounded-full bg-dark flex items-center justify-center overflow-hidden">
                                        {user.avatar ? <img src={user.avatar} className="w-full h-full object-cover" /> : <span className="text-white text-xs font-bold">{user.name.charAt(0)}</span>}
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-dark">{user.name}</p>
                                        <p className="text-[10px] text-gray-400 font-bold">{user.email}</p>
                                    </div>
                                    <span className={`ml-auto text-[9px] uppercase tracking-widest font-bold px-3 py-1 rounded-full ${user.role === 'admin' ? 'bg-purple-100 text-purple-500' : user.role === 'vendor' ? 'bg-blue-100 text-blue-500' : 'bg-primary/10 text-primary'}`}>
                                        {user.role}
                                    </span>
                                </div>
                            )) : <p className="text-gray-400 text-sm font-bold text-center">No users found.</p>}
                        </div>
                    </div>
                </div>
            </>
        );
    };

    const renderTable = () => (
        <div className="bg-white rounded-[40px] shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-8 border-b border-gray-50 flex justify-between items-center bg-white/50 backdrop-blur-sm sticky top-0 z-10">
                <div className="relative w-96">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                        type="text"
                        placeholder={`Search ${currentSection}...`}
                        className="w-full pl-12 pr-6 py-3 bg-gray-50 border border-gray-100 rounded-2xl text-sm font-medium outline-none focus:border-primary transition-all"
                    />
                </div>
                <div className="flex space-x-3">
                    <button className="px-6 py-3 bg-gray-50 border border-gray-100 rounded-2xl text-xs font-bold text-gray-500 hover:bg-white transition-all capitalize">Filter By</button>
                    <button className="px-6 py-3 bg-dark text-white rounded-2xl text-xs font-bold flex items-center space-x-2 shadow-lg shadow-dark/20 hover:bg-gray-800 transition-all">
                        <span>Export CSV</span>
                    </button>
                </div>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead>
                        <tr className="bg-gray-50/50">
                            <th className="px-8 py-5 text-[10px] font-bold text-gray-400 uppercase tracking-widest">ID / Name</th>
                            <th className="px-8 py-5 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Category / Info</th>
                            <th className="px-8 py-5 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Status</th>
                            <th className="px-8 py-5 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                        {data.map((item, i) => (
                            <tr key={item._id || i} className="hover:bg-gray-50/30 transition-colors">
                                <td className="px-8 py-6">
                                    <div className="flex items-center space-x-4">
                                        <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center overflow-hidden">
                                            {item.image || item.avatar ? (
                                                <img src={item.image || item.avatar} alt="" className="w-full h-full object-cover" />
                                            ) : (
                                                <div className="text-gray-400 font-bold uppercase tracking-tight text-[10px]">NA</div>
                                            )}
                                        </div>
                                        <div>
                                            <p className="font-bold text-sm text-dark">
                                                {currentSection === 'vendors'
                                                    ? (item.storeName || item.user?.name || 'Unnamed Store')
                                                    : currentSection === 'transactions' || currentSection === 'withdrawals'
                                                        ? (item.user?.name || item.vendor?.name || `TXN/REQ #${item._id.slice(-6)}`)
                                                        : (item.name || item.domainName || `Order #${item._id.slice(-6)}`)}
                                            </p>
                                            <p className="text-[10px] text-gray-400 font-bold">
                                                {currentSection === 'vendors'
                                                    ? (item.user?.email || 'No Email')
                                                    : currentSection === 'withdrawals'
                                                        ? (item.vendor?.email || 'No Email')
                                                        : (item.email || (item.user && item.user.email) || item.brandName || 'N/A')}
                                            </p>
                                            {currentSection === 'vendors' && item.user?.phoneNumber && (
                                                <p className="text-[10px] text-primary font-bold">{item.user.phoneNumber}</p>
                                            )}
                                        </div>
                                    </div>
                                </td>
                                <td className="px-8 py-6">
                                    <p className="text-sm font-bold text-gray-500">
                                        {currentSection === 'transactions'
                                            ? (item.type === 'credit' ? `+ Rs. ${item.amount}` : `- Rs. ${item.amount}`)
                                            : (item.category || item.accountType || (item.isPaid ? 'Paid' : 'Unpaid'))}
                                    </p>
                                    <p className="text-[10px] text-gray-400 font-bold">
                                        {currentSection === 'transactions'
                                            ? item.description
                                            : currentSection === 'withdrawals'
                                                ? `${item.bankDetails?.bankName} - ${item.bankDetails?.accountNumber}`
                                                : (item.price ? `Rs. ${item.price}` : (item.role || (item.totalPrice && `Rs. ${item.totalPrice}`)))}
                                    </p>
                                </td>
                                <td className="px-8 py-6">
                                    <span className={`px-4 py-1.5 rounded-full text-[10px] font-bold tracking-widest uppercase ${item.status === 'approved' || item.status === 'delivered' || item.isPaid
                                        ? 'bg-green-100 text-green-500'
                                        : item.status === 'pending' || item.status === 'refund-pending'
                                            ? 'bg-yellow-100 text-yellow-500'
                                            : 'bg-red-100 text-red-500'
                                        }`}>
                                        {item.status || (item.isPaid ? 'Paid' : 'Pending')}
                                    </span>
                                </td>
                                <td className="px-8 py-6">
                                    <div className="flex space-x-2">
                                        {(currentSection === 'products' || currentSection === 'vendors' || currentSection === 'withdrawals') && (item.status === 'pending' || item.status === 'approved') && (
                                            <>
                                                {item.status === 'pending' && (
                                                    <button
                                                        onClick={() => handleUpdateStatus(currentSection === 'products' ? 'product' : currentSection === 'vendors' ? 'vendor' : 'withdrawal', item._id, 'approved')}
                                                        className="w-8 h-8 rounded-lg bg-green-500/10 text-green-500 flex items-center justify-center hover:bg-green-500 hover:text-white transition-all shadow-sm"
                                                        title="Approve"
                                                    >
                                                        <CheckCircle2 className="w-4 h-4" />
                                                    </button>
                                                )}
                                                {currentSection === 'withdrawals' && item.status === 'approved' && (
                                                    <button
                                                        onClick={() => {
                                                            const txId = prompt("Enter Transaction ID:");
                                                            if (txId) handleUpdateStatus('withdrawal', item._id, 'paid', { transactionId: txId });
                                                        }}
                                                        className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center hover:bg-primary hover:text-white transition-all shadow-sm"
                                                        title="Mark as Paid"
                                                    >
                                                        <DollarSign className="w-4 h-4" />
                                                    </button>
                                                )}
                                                <button
                                                    onClick={() => handleUpdateStatus(currentSection === 'products' ? 'product' : currentSection === 'vendors' ? 'vendor' : 'withdrawal', item._id, 'rejected')}
                                                    className="w-8 h-8 rounded-lg bg-red-500/10 text-red-500 flex items-center justify-center hover:bg-red-500 hover:text-white transition-all shadow-sm"
                                                    title="Reject"
                                                >
                                                    <XCircle className="w-4 h-4" />
                                                </button>
                                            </>
                                        )}
                                        {currentSection === 'vendors' && item.status === 'approved' && (
                                            <button
                                                onClick={() => setMessageModal({ isOpen: true, vendorId: item._id, vendorName: item.storeName || item.user?.name, message: '' })}
                                                className="w-8 h-8 rounded-lg bg-blue-500/10 text-blue-500 flex items-center justify-center hover:bg-blue-500 hover:text-white transition-all shadow-sm"
                                                title="Send Message"
                                            >
                                                <MessageSquare className="w-4 h-4" />
                                            </button>
                                        )}
                                        <button className="w-8 h-8 rounded-lg bg-gray-100 text-gray-400 flex items-center justify-center hover:bg-dark hover:text-white transition-all">
                                            <MoreVertical className="w-4 h-4" />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            {data.length === 0 && (
                <div className="p-20 text-center">
                    <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Search className="w-8 h-8 text-gray-200" />
                    </div>
                    <h3 className="text-xl font-bold text-dark mb-2">No {currentSection} found</h3>
                    <p className="text-gray-400 text-sm">We couldn't find any items matching your criteria.</p>
                </div>
            )}
        </div>
    );

    const renderCMS = () => (
        <div className="space-y-8">
            <div className="bg-white rounded-[40px] p-8 shadow-sm border border-gray-100">
                <h3 className="text-xl font-bold font-display text-dark mb-6">Add New Banner</h3>
                <form onSubmit={handleAddBanner} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <input type="text" placeholder="Banner Title" value={newBanner.title} onChange={e => setNewBanner({ ...newBanner, title: e.target.value })} className="px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl text-sm font-medium outline-none focus:border-primary" required />
                    <input type="text" placeholder="Image URL" value={newBanner.image} onChange={e => setNewBanner({ ...newBanner, image: e.target.value })} className="px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl text-sm font-medium outline-none focus:border-primary" required />
                    <input type="text" placeholder="Target Link (e.g., /products)" value={newBanner.link} onChange={e => setNewBanner({ ...newBanner, link: e.target.value })} className="px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl text-sm font-medium outline-none focus:border-primary" />
                    <input type="text" placeholder="Offer Text (e.g., 50% OFF)" value={newBanner.offerText} onChange={e => setNewBanner({ ...newBanner, offerText: e.target.value })} className="px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl text-sm font-medium outline-none focus:border-primary" />
                    <select value={newBanner.position} onChange={e => setNewBanner({ ...newBanner, position: e.target.value })} className="px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl text-sm font-medium outline-none focus:border-primary">
                        <option value="hero">Hero Slider</option>
                        <option value="main">Main Section</option>
                        <option value="sidebar">Sidebar</option>
                        <option value="footer">Footer</option>
                    </select>
                    <button type="submit" className="py-4 bg-dark text-white rounded-2xl font-bold hover:bg-gray-800 transition-colors">Add Banner</button>
                </form>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                {data.map(banner => (
                    <div key={banner._id} className="bg-white rounded-[40px] p-6 shadow-sm border border-gray-100 relative group overflow-hidden">
                        <div className="w-full h-40 bg-gray-100 rounded-2xl mb-6 overflow-hidden relative">
                            <img src={banner.image} alt={banner.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                            <div className="absolute inset-0 bg-dark/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                <button onClick={() => handleDeleteBanner(banner._id)} className="w-12 h-12 bg-red-500 text-white rounded-full flex items-center justify-center shadow-xl hover:bg-red-600 transition-colors transform translate-y-4 group-hover:translate-y-0 duration-300">
                                    <XCircle className="w-6 h-6" />
                                </button>
                            </div>
                        </div>
                        <div className="flex justify-between items-start">
                            <div>
                                <span className="text-[10px] font-bold text-primary uppercase tracking-widest bg-primary/10 px-3 py-1 rounded-full mb-3 inline-block">{banner.position}</span>
                                <h4 className="font-bold text-dark text-lg leading-tight mb-1">{banner.title}</h4>
                                {banner.offerText && <p className="text-sm font-bold text-accent">{banner.offerText}</p>}
                                <p className="text-xs text-gray-400 truncate mt-2">Links to: {banner.link || 'None'}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            {data.length === 0 && <div className="col-span-full text-center p-12 text-gray-500 font-bold">No banners added yet.</div>}
        </div>
    );

    return (
        <AdminLayout
            currentSection={currentSection}
            setCurrentSection={setCurrentSection}
            notifications={notifications}
            unreadCount={unreadCount}
            showNotifications={showNotifications}
            setShowNotifications={setShowNotifications}
            markAsRead={markAsRead}
        >
            {loading ? (
                <div className="flex items-center justify-center h-96">
                    <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                </div>
            ) : currentSection === 'dashboard' ? (
                renderOverview()
            ) : currentSection === 'cms' ? (
                renderCMS()
            ) : (
                renderTable()
            )}

            {/* Send Message Modal */}
            {messageModal.isOpen && (
                <div className="fixed inset-0 bg-dark/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
                    <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl animate-in slide-in-from-bottom-4 duration-300">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-xl font-bold font-display text-dark">Message Vendor</h3>
                            <button onClick={() => setMessageModal({ isOpen: false, vendorId: null, vendorName: '', message: '' })} className="text-gray-400 hover:text-dark">
                                <XCircle className="w-6 h-6" />
                            </button>
                        </div>
                        <p className="text-sm text-gray-500 mb-4 font-medium">
                            Sending alert notification to <span className="font-bold text-dark">{messageModal.vendorName}</span>.
                        </p>
                        <textarea
                            value={messageModal.message}
                            onChange={(e) => setMessageModal({ ...messageModal, message: e.target.value })}
                            placeholder="Type your message here..."
                            className="w-full h-32 p-4 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-primary/20 text-dark resize-none font-medium text-sm mb-6"
                        />
                        <button
                            onClick={handleSendMessage}
                            disabled={!messageModal.message.trim()}
                            className="w-full py-4 bg-primary text-white rounded-xl font-bold hover:bg-dark transition-colors flex justify-center items-center space-x-2 disabled:bg-gray-300 disabled:cursor-not-allowed"
                        >
                            <span>Send Notification</span>
                            <Send className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
};

export default AdminDashboard;
