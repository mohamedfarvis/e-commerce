import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import {
    BarChart2,
    Layers,
    ClipboardList,
    Wallet,
    Settings,
    Plus,
    Star,
    Store as StoreIcon,
    Bell,
    Calendar,
    Search,
    ChevronDown,
    MoreVertical,
    LogOut,
    CheckCircle2,
    DollarSign,
    Package,
    Camera,
    Clock,
    XCircle
} from 'lucide-react';

const VendorDashboard = () => {
    const { userInfo, logout } = useAuth();
    const navigate = useNavigate();

    const [currentSection, setCurrentSection] = useState('summary');
    const [stats, setStats] = useState(null);
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showAddModal, setShowAddModal] = useState(false);
    const [categories, setCategories] = useState([]);
    const [error, setError] = useState('');
    const [vendorStatus, setVendorStatus] = useState('approved'); // Default to approved for initial UI, then fetch real
    const [newProduct, setNewProduct] = useState({
        name: '',
        price: '',
        description: '',
        category: '',
        countInStock: '',
        image: ''
    });

    const [notifications, setNotifications] = useState([]);
    const [unreadCount, setUnreadCount] = useState(0);
    const [showNotifications, setShowNotifications] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [editProduct, setEditProduct] = useState(null);

    // Finance State
    const [showWithdrawModal, setShowWithdrawModal] = useState(false);
    const [showReportsModal, setShowReportsModal] = useState(false);
    const [withdrawals, setWithdrawals] = useState([]);
    const [reports, setReports] = useState([]);
    const [withdrawAmount, setWithdrawAmount] = useState('');

    const apiBase = 'http://localhost:5000/api/vendor';
    const config = {
        headers: {
            Authorization: `Bearer ${userInfo?.token}`
        }
    };

    const handleSignOut = () => {
        logout();
        navigate('/login');
    };

    useEffect(() => {
        if (!userInfo) {
            navigate('/login');
        } else if (userInfo.role !== 'vendor' && userInfo.role !== 'admin') {
            navigate('/');
        }
    }, [userInfo, navigate]);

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
        if (userInfo) {
            fetchStats();
            fetchCategories();
            fetchNotifications();

            // Poll for notifications every 30 seconds
            const interval = setInterval(fetchNotifications, 30000);
            return () => clearInterval(interval);
        }
    }, [userInfo]);

    useEffect(() => {
        if (userInfo) {
            fetchSectionData();
        }
    }, [currentSection, userInfo]);

    const fetchStats = async () => {
        try {
            const res = await axios.get(`${apiBase}/stats`, config);
            let statsData = res.data;

            // Manual fallback for Demo User if stats are empty
            if (userInfo?._id === '000000000000000000000202' && (!statsData || Object.keys(statsData).length === 0)) {
                statsData = {
                    rating: 4.8,
                    revenue: 12450.00,
                    pendingOrders: 3,
                    storeName: 'Premium Store'
                };
            }
            setStats(statsData);
        } catch (error) {
            console.error('Error fetching vendor stats:', error);
            if (error.response?.status === 403) {
                setVendorStatus(error.response.data.status || 'pending');
            }
        }
    };

    const fetchCategories = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/categories');
            setCategories(res.data);
        } catch (error) {
            console.error('Error fetching categories:', error);
        }
    };

    const handleImageUpload = async (e, type, target = 'product') => {
        const file = e.target.files[0];
        if (!file) return;

        const formData = new FormData();
        formData.append('image', file);

        setLoading(true);
        try {
            const uploadConfig = {
                headers: {
                    'Content-Type': 'multipart/form-data',
                    Authorization: `Bearer ${userInfo.token}`
                }
            };

            const { data } = await axios.post('http://localhost:5000/api/upload', formData, uploadConfig);

            if (target === 'product') {
                if (type === 'add') {
                    setNewProduct({ ...newProduct, image: data.url });
                } else {
                    setEditProduct({ ...editProduct, image: data.url });
                }
            } else if (target === 'vendor') {
                // Update vendor profile directly
                await axios.put(`${apiBase}/profile`, { [type]: data.url }, config);
                fetchStats();
                alert(`${type.replace('store', 'Store ')} updated successfully!`);
            }
        } catch (error) {
            console.error('Upload Error:', error);
            alert(error.response?.data?.message || 'Failed to upload image');
        } finally {
            setLoading(false);
        }
    };

    const fetchSectionData = async () => {
        setLoading(true);
        try {
            let endpoint = '';
            switch (currentSection) {
                case 'my-products': endpoint = '/products'; break;
                case 'customer-orders': endpoint = '/orders'; break;
                case 'notifications': endpoint = '/notifications'; break;
                default: break;
            }

            if (endpoint) {
                const res = await axios.get(`${apiBase}${endpoint}`, config);
                setData(res.data);
            }

            if (currentSection === 'finance') {
                const [wRes, rRes] = await Promise.all([
                    axios.get(`${apiBase}/withdrawals`, config),
                    axios.get(`${apiBase}/reports`, config)
                ]);
                setWithdrawals(wRes.data);
                setReports(rRes.data);
            }
        } catch (error) {
            console.error(`Error fetching ${currentSection}:`, error);
            // Fallback for sections not yet implemented in backend
            if (currentSection === 'notifications') setData([]);
        } finally {
            setLoading(false);
        }
    };

    const handleAddProduct = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            await axios.post(`${apiBase}/products`, newProduct, config);
            setShowAddModal(false);
            setNewProduct({ name: '', price: '', description: '', category: '', countInStock: '', image: '' });
            fetchSectionData();
            fetchStats();
            alert('Product added successfully!');
        } catch (error) {
            console.error('Error adding product:', error);
            setError(error.response?.data?.message || 'Failed to add product.');
        } finally {
            setLoading(false);
        }
    };

    const handleUpdateProduct = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            await axios.put(`${apiBase}/products/${editProduct._id}`, editProduct, config);
            setShowEditModal(false);
            setEditProduct(null);
            fetchSectionData();
            alert('Product updated successfully!');
        } catch (error) {
            console.error('Error updating product:', error);
            setError(error.response?.data?.message || 'Failed to update product.');
        } finally {
            setLoading(false);
        }
    };

    const openEditModal = (product) => {
        setEditProduct({
            _id: product._id,
            name: product.name,
            price: product.price,
            description: product.description,
            category: product.category?._id || product.category,
            countInStock: product.countInStock,
            image: product.image
        });
        setShowEditModal(true);
    };

    const handleMarkDelivered = async (orderId) => {
        setLoading(true);
        setError('');
        try {
            await axios.put(`${apiBase}/orders/${orderId}/deliver`, { status: 'delivered' }, config);
            fetchSectionData();
            fetchStats();
            alert('Order marked as delivered!');
        } catch (error) {
            console.error('Error updating order:', error);
            alert(error.response?.data?.message || 'Failed to update order status.');
        } finally {
            setLoading(false);
        }
    };

    const handleWithdraw = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            await axios.post(`${apiBase}/withdraw`, { amount: Number(withdrawAmount) }, config);
            setShowWithdrawModal(false);
            setWithdrawAmount('');
            fetchSectionData();
            fetchStats();
            alert('Withdrawal request submitted successfully!');
        } catch (error) {
            console.error('Error requesting withdrawal:', error);
            setError(error.response?.data?.message || 'Failed to request withdrawal.');
        } finally {
            setLoading(false);
        }
    };

    const navItems = [
        { id: 'summary', name: 'Summary', icon: BarChart2 },
        { id: 'my-products', name: 'My Products', icon: Layers },
        { id: 'customer-orders', name: 'Customer Orders', icon: ClipboardList },
        { id: 'finance', name: 'Finance', icon: Wallet },
        { id: 'store-profile', name: 'Store Profile', icon: Settings },
    ];

    const renderSummary = () => (
        <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-14 px-4">
                {[
                    { label: 'Store Rating', value: stats?.rating || '0.0', icon: Star, color: 'from-accent/20 to-accent/5', text: 'text-accent', delta: '+0.2 this week' },
                    { label: 'Total Revenue', value: `Rs. ${stats?.revenue || 0}`, icon: DollarSign, color: 'from-secondary to-secondary/80', text: 'text-white', delta: '+12.5%', isDark: true },
                    { label: 'Pending Orders', value: stats?.pendingOrders || 0, icon: Clock, color: 'from-red-500/20 to-red-500/5', text: 'text-red-500', delta: 'Requires action' },
                ].map((stat, i) => (
                    <div key={i} className={`p-10 rounded-[40px] shadow-sm border border-gray-100 relative overflow-hidden group hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 ${stat.isDark ? 'bg-gradient-to-br ' + stat.color : 'bg-white'}`}>
                        {stat.isDark && <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-3xl group-hover:scale-150 transition-transform duration-700"></div>}
                        <div className="flex justify-between items-start mb-8 relative z-10">
                            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${stat.isDark ? 'bg-white/20' : 'bg-gray-50'}`}>
                                <stat.icon className={`w-6 h-6 ${stat.isDark ? 'text-white' : stat.text}`} />
                            </div>
                            <span className={`text-[10px] font-bold uppercase tracking-widest ${stat.isDark ? 'text-white/60' : 'text-gray-400'}`}>{stat.delta}</span>
                        </div>
                        <p className={`text-sm font-bold uppercase tracking-widest mb-1 ${stat.isDark ? 'text-white/60' : 'text-gray-400'}`}>{stat.label}</p>
                        <div className="flex items-center space-x-3 relative z-10">
                            <h3 className={`text-4xl font-display font-bold ${stat.isDark ? 'text-white' : 'text-dark'}`}>{stat.value}</h3>
                            {stat.label === 'Store Rating' && (
                                <div className="flex text-accent">
                                    <Star className="w-4 h-4 fill-current" />
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            <div className="bg-white rounded-[48px] p-12 shadow-[0_20px_50px_rgba(0,0,0,0.02)] border border-gray-100/50 mx-4">
                <div className="flex justify-between items-center mb-12">
                    <div>
                        <h3 className="text-2xl font-bold text-dark tracking-tight">Sales Performance</h3>
                        <p className="text-gray-400 font-medium text-sm mt-1">Real-time revenue stream analysis</p>
                    </div>
                    <div className="flex items-center space-x-6">
                        <div className="flex items-center space-x-2">
                            <span className="w-2.5 h-2.5 bg-secondary rounded-full shadow-lg shadow-secondary/30"></span>
                            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Revenue</span>
                        </div>
                        <select className="bg-gray-50 border-none rounded-xl px-4 py-2 text-xs font-bold text-dark outline-none cursor-pointer hover:bg-gray-100 transition-colors">
                            <option>Last 7 Days</option>
                            <option>Last 30 Days</option>
                        </select>
                    </div>
                </div>
                <div className="h-72 flex items-end space-x-8 px-4">
                    {[35, 60, 40, 85, 50, 95, 70].map((h, i) => (
                        <div key={i} className="flex-grow flex flex-col items-center group">
                            <div
                                className="w-full bg-secondary/10 rounded-xl group-hover:bg-gradient-to-t group-hover:from-secondary group-hover:to-secondary/80 transition-all duration-500 cursor-pointer relative shadow-sm"
                                style={{ height: `${h}%` }}
                            >
                                <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-dark text-white px-3 py-1.5 rounded-xl text-[10px] font-bold opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 shadow-xl z-10 whitespace-nowrap">
                                    Rs. {(h * 2000).toLocaleString()}
                                </div>
                            </div>
                            <span className="text-[10px] font-bold text-gray-300 group-hover:text-dark transition-colors mt-6 uppercase tracking-widest">Day {i + 1}</span>
                        </div>
                    ))}
                </div>
            </div>
        </>
    );

    const renderFinance = () => (
        <div className="space-y-12 px-4 animate-in fade-in slide-in-from-bottom-6 duration-700">
            <div className="bg-dark rounded-[48px] p-16 text-white relative overflow-hidden shadow-[0_40px_80px_-15px_rgba(0,0,0,0.3)] border border-white/5">
                <div className="absolute top-0 right-0 w-96 h-96 bg-secondary opacity-10 rounded-full -mr-48 -mt-48 blur-[100px] animate-pulse"></div>
                <div className="flex justify-between items-start mb-10 relative z-10">
                    <div>
                        <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-gray-500 mb-3">Liquidity Pool</p>
                        <h2 className="text-7xl font-display font-bold tracking-tight">Rs. {(stats?.availableBalance || stats?.revenue || 0).toLocaleString()}</h2>
                    </div>
                    <div className="w-16 h-16 bg-white/5 rounded-[22px] flex items-center justify-center border border-white/10">
                        <Wallet className="text-secondary w-8 h-8" />
                    </div>
                </div>
                <div className="flex space-x-6 relative z-10">
                    <button
                        onClick={() => setShowWithdrawModal(true)}
                        className="px-12 py-5 bg-secondary text-white rounded-[22px] font-bold hover:scale-105 active:scale-95 transition-all duration-300 shadow-[0_20px_40px_-10px_rgba(33,197,94,0.4)]"
                    >
                        Request Payout
                    </button>
                    <button
                        onClick={() => setShowReportsModal(true)}
                        className="px-12 py-5 bg-white/5 text-white rounded-[22px] font-bold hover:bg-white/10 transition-all duration-300 border border-white/10"
                    >
                        Export Reports
                    </button>
                </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                <div className="bg-white p-12 rounded-[48px] border border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.02)]">
                    <h3 className="text-2xl font-bold text-dark mb-8 tracking-tight">Payout Activity</h3>
                    <div className="space-y-8 max-h-[500px] overflow-y-auto pr-4 custom-scrollbar">
                        {withdrawals.length === 0 ? (
                            <div className="text-center py-16 bg-gray-50 rounded-[32px]">
                                <p className="text-gray-400 text-sm font-bold uppercase tracking-widest">No payout history</p>
                            </div>
                        ) : (
                            withdrawals.map(w => (
                                <div key={w._id} className="flex justify-between items-center group transition-all duration-300">
                                    <div className="flex items-center space-x-5">
                                        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center border shadow-sm ${w.status === 'paid' ? 'bg-green-500/5 border-green-100' : 'bg-yellow-500/5 border-yellow-100'}`}>
                                            <Wallet className={`${w.status === 'paid' ? 'text-green-500' : 'text-yellow-500'} w-6 h-6`} />
                                        </div>
                                        <div>
                                            <p className="font-bold text-dark text-lg italic tracking-tight">Payout #{w._id.slice(-6)}</p>
                                            <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mt-0.5">{new Date(w.requestedAt).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="font-bold text-dark text-lg">Rs. {w.amount.toLocaleString()}</p>
                                        <span className={`text-[10px] font-bold uppercase tracking-[0.2em] px-3 py-1 bg-gray-100 rounded-full mt-2 inline-block ${w.status === 'paid' ? 'text-green-500' : 'text-yellow-500'}`}>{w.status}</span>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
                <div className="bg-white p-12 rounded-[48px] border border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.02)]">
                    <h3 className="text-2xl font-bold text-dark mb-8 tracking-tight">Receiving Method</h3>
                    <div className="p-10 bg-dark rounded-[40px] border border-white/5 mb-8 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-secondary opacity-10 rounded-full -mr-16 -mt-16 blur-2xl group-hover:scale-125 transition-transform duration-500"></div>
                        <div className="flex items-center space-x-6 mb-6 relative z-10">
                            <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center border border-white/10 backdrop-blur-md">
                                <DollarSign className="text-white w-8 h-8" />
                            </div>
                            <div>
                                <p className="font-bold text-white text-xl tracking-tight">Main Settlement Account</p>
                                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-[0.2em] mt-1 italic">Verified System Bank</p>
                            </div>
                        </div>
                        <div className="space-y-2 relative z-10">
                            <p className="text-xs text-secondary font-bold tracking-widest uppercase">Direct Bank Transfer</p>
                            <p className="text-xs text-gray-500 font-medium">Automatic settlement every 14 days</p>
                        </div>
                    </div>
                    <button className="w-full py-5 border-2 border-dashed border-gray-100 text-gray-400 rounded-[28px] font-bold text-sm hover:border-secondary hover:text-secondary hover:bg-secondary/5 transition-all duration-300">
                        Update Payout Details
                    </button>
                </div>
            </div>
        </div>
    );

    const renderProfile = () => (
        <div className="max-w-4xl bg-white rounded-[48px] p-16 border border-gray-100 shadow-[0_30px_60px_rgba(0,0,0,0.02)] mx-4 animate-in fade-in slide-in-from-bottom-8 duration-700">
            <div className="flex items-center space-x-12 mb-16 px-4">
                <div className="w-40 h-40 bg-gray-50 rounded-[48px] border-[6px] border-white shadow-2xl flex items-center justify-center overflow-hidden relative group cursor-pointer transition-transform duration-500 hover:scale-105" onClick={() => document.getElementById('logo-upload').click()}>
                    {stats?.storeLogo ? (
                        <img src={stats.storeLogo} alt="Logo" className="w-full h-full object-cover" />
                    ) : (
                        <StoreIcon className="w-16 h-16 text-gray-200" />
                    )}
                    <div className="absolute inset-0 bg-dark/70 text-white opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-[10px] font-bold uppercase tracking-[0.2em] backdrop-blur-sm">Update Logo</div>
                    <input type="file" id="logo-upload" className="hidden" accept="image/*" onChange={(e) => handleImageUpload(e, 'storeLogo', 'vendor')} />
                </div>
                <div>
                    <h2 className="text-4xl font-display font-bold text-dark tracking-tight">{stats?.storeName || 'Your Store'}</h2>
                    <p className="text-gray-400 font-medium text-lg mt-3 bg-gray-50 px-4 py-2 rounded-xl inline-block">Public Identity Management</p>
                </div>
            </div>
            <form className="grid grid-cols-2 gap-10 px-4">
                <div className="space-y-3 col-span-2 md:col-span-1 text-dark">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] ml-2">Store Brand Name</label>
                    <input type="text" defaultValue={stats?.storeName} className="w-full px-8 py-5 bg-gray-50 border border-transparent rounded-[24px] focus:outline-none focus:border-secondary focus:bg-white focus:shadow-xl focus:shadow-secondary/5 transition-all font-bold text-sm" />
                </div>
                <div className="space-y-3 col-span-2 md:col-span-1 text-dark">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] ml-2">Registered Email</label>
                    <input type="email" defaultValue={userInfo?.email} className="w-full px-8 py-5 bg-gray-50 border border-transparent rounded-[24px] focus:outline-none focus:border-secondary focus:bg-white focus:shadow-xl focus:shadow-secondary/5 transition-all font-bold text-sm" />
                </div>
                <div className="space-y-3 col-span-2 text-dark">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] ml-2">Bio & Mission</label>
                    <textarea rows="5" className="w-full px-8 py-5 bg-gray-50 border border-transparent rounded-[24px] focus:outline-none focus:border-secondary focus:bg-white focus:shadow-xl focus:shadow-secondary/5 transition-all font-bold text-sm resize-none leading-relaxed" placeholder="Tell customers about your brand legacy..."></textarea>
                </div>
                <div className="col-span-2 pt-6">
                    <button type="button" className="px-14 py-5 bg-dark text-white rounded-[24px] font-bold hover:scale-105 active:scale-95 transition-all duration-300 shadow-[0_20px_40px_rgba(0,0,0,0.15)] hover:shadow-secondary/20">Sync Changes</button>
                </div>
            </form>
        </div>
    );

    const renderTable = () => (
        <div className="bg-white rounded-[48px] shadow-[0_20px_50px_rgba(0,0,0,0.02)] border border-gray-100/50 overflow-hidden mx-4">
            <div className="p-10 border-b border-gray-50 flex justify-between items-center bg-white/50 backdrop-blur-md sticky top-0 z-10 font-bold">
                <h3 className="text-2xl text-dark tracking-tight capitalize">{currentSection.replace('-', ' ')}</h3>
                <div className="relative w-80">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                        type="text"
                        placeholder={`Search ${currentSection.replace('-', ' ')}...`}
                        className="w-full pl-12 pr-6 py-4 bg-gray-50 border border-gray-100 rounded-[20px] text-sm font-medium outline-none focus:border-secondary focus:bg-white transition-all"
                    />
                </div>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead>
                        <tr className="bg-gray-50/30">
                            <th className="px-10 py-6 text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Product / Order ID</th>
                            <th className="px-10 py-6 text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Details & Pricing</th>
                            <th className="px-10 py-6 text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Live Status</th>
                            <th className="px-10 py-6 text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                        {data.map((item, i) => (
                            <tr key={item._id || i} className="hover:bg-gray-50/50 transition-colors">
                                <td className="px-10 py-8">
                                    <div className="flex items-center space-x-5">
                                        <div className="w-14 h-14 rounded-2xl bg-gray-50 flex items-center justify-center overflow-hidden border border-gray-100 shadow-sm group-hover:scale-110 transition-transform duration-300">
                                            {item.image ? (
                                                <img src={item.image} alt="" className="w-full h-full object-cover" />
                                            ) : (
                                                <Package className="w-6 h-6 text-gray-200" />
                                            )}
                                        </div>
                                        <div>
                                            <p className="font-bold text-base text-dark tracking-tight">{item.name || `Order #${item._id.slice(-6)}`}</p>
                                            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-[0.1em] mt-0.5">{item.brand || (item.user && item.user.name) || 'Global Listing'}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-10 py-8">
                                    <p className="text-sm font-bold text-dark/70">{item.category?.name || (item.isPaid ? 'Payment Confirmed' : 'Awaiting Payment')}</p>
                                    <p className="text-xs text-secondary font-bold mt-1">Rs. {(item.price || item.vendorTotal || item.totalPrice || 0).toLocaleString()}</p>
                                </td>
                                <td className="px-10 py-8">
                                    <span className={`px-5 py-2 rounded-xl text-[10px] font-bold tracking-[0.1em] uppercase border shadow-sm ${item.status === 'delivered' || item.isApproved || item.isPaid
                                        ? 'bg-green-500/10 text-green-600 border-green-200/50'
                                        : item.status === 'pending' || !item.isApproved
                                            ? 'bg-yellow-500/10 text-yellow-600 border-yellow-200/50'
                                            : 'bg-red-500/10 text-red-600 border-red-200/50'
                                        }`}>
                                        <span className="mr-1.5 opacity-50">●</span>
                                        {item.status || (item.isApproved ? 'Active' : 'Awaiting Review')}
                                    </span>
                                </td>
                                <td className="px-8 py-6">
                                    <div className="flex items-center space-x-2">
                                        {currentSection === 'my-products' && (
                                            <button
                                                onClick={() => openEditModal(item)}
                                                className="w-8 h-8 rounded-lg bg-secondary/10 text-secondary flex items-center justify-center hover:bg-secondary hover:text-white transition-all shadow-sm"
                                            >
                                                <Settings className="w-4 h-4" />
                                            </button>
                                        )}
                                        {currentSection === 'customer-orders' && item.isPaid && item.status !== 'delivered' && (
                                            <button
                                                onClick={() => handleMarkDelivered(item._id)}
                                                className="px-4 py-1.5 bg-primary text-white rounded-lg text-xs font-bold hover:scale-105 active:scale-95 transition-all shadow-sm"
                                            >
                                                Mark Delivered
                                            </button>
                                        )}
                                        <button className="p-2 hover:bg-gray-100 rounded-xl transition-colors">
                                            <MoreVertical className="w-4 h-4 text-gray-400" />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            {data.length === 0 && !loading && (
                <div className="p-20 text-center">
                    <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Plus className="w-8 h-8 text-gray-200" />
                    </div>
                    <h3 className="text-xl font-bold text-dark mb-2">No items found</h3>
                    <button onClick={() => setShowAddModal(true)} className="text-secondary font-bold hover:underline">Start adding your products</button>
                </div>
            )}
        </div>
    );

    return (
        <div className="flex bg-[#f8fafc] min-h-screen font-sans overflow-hidden">
            {/* Premium Glassmorphic Sidebar */}
            <aside className="w-80 bg-white/80 backdrop-blur-xl border-r border-gray-100 flex flex-col h-screen sticky top-0 flex-shrink-0 shadow-[20px_0_40px_rgba(0,0,0,0.02)] z-30">
                <div className="p-8 flex flex-col h-full overflow-y-auto custom-scrollbar">
                    <div className="flex items-center space-x-4 mb-14 flex-shrink-0">
                        <div className="w-12 h-12 bg-gradient-to-br from-secondary to-secondary/80 rounded-[18px] flex items-center justify-center shadow-xl shadow-secondary/20 transform -rotate-6">
                            <StoreIcon className="text-white w-6 h-6" />
                        </div>
                        <div>
                            <span className="text-2xl font-display font-bold tracking-tight text-dark">Store<span className="text-secondary">Hub</span></span>
                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] leading-none mt-1">Prime Partner</p>
                        </div>
                    </div>

                    <nav className="space-y-2 mb-12 flex-grow">
                        {navItems.map(item => (
                            <button
                                key={item.id}
                                onClick={() => setCurrentSection(item.id)}
                                className={`w-full flex items-center space-x-4 px-6 py-4 rounded-[22px] font-bold transition-all duration-300 group ${currentSection === item.id ? 'bg-secondary text-white shadow-[0_10px_25px_-5px_rgba(33,197,94,0.3)] translate-x-1' : 'text-gray-400 hover:bg-gray-50 hover:text-dark'}`}
                            >
                                <item.icon className={`w-5 h-5 transition-transform duration-300 group-hover:scale-110 ${currentSection === item.id ? 'text-white' : 'text-gray-300'}`} />
                                <span className="tracking-tight">{item.name}</span>
                            </button>
                        ))}
                    </nav>

                    <div className="mt-auto space-y-6 flex-shrink-0">
                        <div className="bg-dark rounded-[36px] p-8 text-white relative overflow-hidden group shadow-2xl shadow-dark/20 border border-white/5">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-secondary opacity-20 rounded-full -mr-16 -mt-16 blur-3xl transition-all duration-500 group-hover:scale-110"></div>
                            <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500 mb-3 relative z-10">Balance</h4>
                            <p className="text-3xl font-display font-bold mb-8 relative z-10">Rs. {stats?.revenue || 0}</p>
                            <button onClick={() => setCurrentSection('finance')} className="w-full py-4 bg-secondary text-white rounded-2xl text-xs font-bold uppercase tracking-widest hover:scale-105 active:scale-95 transition-all relative z-10 shadow-lg shadow-secondary/20">Withdraw Now</button>
                        </div>

                        <button
                            onClick={handleSignOut}
                            className="w-full flex items-center space-x-3 px-6 py-4 text-red-500 hover:bg-red-50 transition-all font-bold text-sm bg-red-50/50 rounded-2xl border border-red-100/50"
                        >
                            <LogOut className="w-5 h-5" />
                            <span>Sign Out</span>
                        </button>
                    </div>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="flex-grow h-screen overflow-y-auto p-12 custom-scrollbar">
                <header className="flex justify-between items-end mb-16 px-4">
                    <div>
                        <h1 className="text-[42px] font-display font-bold text-dark leading-tight tracking-tight">Bonjour, <span className="text-secondary">{stats?.storeName || 'Partner'}</span></h1>
                        <p className="text-gray-400 font-medium text-lg mt-2 tracking-tight">Here's what's happening with your store today.</p>
                    </div>
                    <div className="flex items-center space-x-4 relative">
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

                            {/* Notification Dropdown */}
                            {showNotifications && (
                                <div className="absolute right-0 mt-4 w-96 bg-white rounded-[32px] shadow-2xl border border-gray-100 z-50 overflow-hidden animate-in fade-in slide-in-from-top-4 duration-300">
                                    <div className="p-6 border-b border-gray-50 flex justify-between items-center bg-gray-50/50">
                                        <h4 className="font-bold text-dark">Notifications</h4>
                                        <span className="text-[10px] font-bold text-primary uppercase tracking-widest">{unreadCount} New</span>
                                    </div>
                                    <div className="max-h-[400px] overflow-y-auto custom-scrollbar">
                                        {notifications.length === 0 ? (
                                            <div className="p-10 text-center">
                                                <p className="text-gray-400 text-sm font-medium">No alerts today.</p>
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
                                                        <h5 className="font-bold text-sm text-dark">{n.title}</h5>
                                                        <span className="text-[10px] text-gray-400 font-medium">
                                                            {new Date(n.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                        </span>
                                                    </div>
                                                    <p className="text-xs text-gray-500 leading-relaxed">{n.message}</p>
                                                </div>
                                            ))
                                        )}
                                    </div>
                                    <div className="p-4 bg-gray-50/50 text-center">
                                        <button
                                            onClick={() => setCurrentSection('notifications')}
                                            className="text-[10px] font-bold text-gray-400 uppercase tracking-widest hover:text-primary transition-colors"
                                        >
                                            View All Alerts
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                        <button
                            onClick={() => setShowAddModal(true)}
                            className="px-8 py-4 bg-dark text-white rounded-[22px] font-bold flex items-center space-x-3 shadow-[0_15px_30px_-5px_rgba(0,0,0,0.1)] hover:scale-105 active:scale-95 transition-all duration-300 border border-white/10"
                        >
                            <div className="w-6 h-6 bg-secondary text-white rounded-lg flex items-center justify-center">
                                <Plus className="w-4 h-4" />
                            </div>
                            <span>New Product</span>
                        </button>
                    </div>
                </header>

                {vendorStatus !== 'approved' ? (
                    <div className="flex flex-col items-center justify-center h-[60vh] text-center px-4">
                        <div className={`w-24 h-24 rounded-full flex items-center justify-center mb-8 ${vendorStatus === 'pending' ? 'bg-yellow-100/50' : 'bg-red-100/50'}`}>
                            {vendorStatus === 'pending' ? (
                                <Clock className="w-12 h-12 text-yellow-500 animate-pulse" />
                            ) : (
                                <XCircle className="w-12 h-12 text-red-500" />
                            )}
                        </div>
                        <h2 className="text-4xl font-display font-bold text-dark mb-4">
                            {vendorStatus === 'pending' ? 'Account Pending Approval' : 'Account Not Accepted'}
                        </h2>
                        <p className="max-w-md text-gray-500 text-lg font-medium leading-relaxed mb-8">
                            {vendorStatus === 'pending'
                                ? "We've received your application! Our admins are currently reviewing your store details. You'll receive an SMS as soon as your account is activated."
                                : "Unfortunately, your vendor application was not accepted at this time. Please contact our support team at support@buytoday.lk for more information."}
                        </p>
                        <button
                            onClick={() => navigate('/')}
                            className="px-10 py-4 bg-dark text-white rounded-2xl font-bold shadow-xl shadow-dark/10 hover:shadow-dark/20 transition-all"
                        >
                            Return to Homepage
                        </button>
                    </div>
                ) : (
                    <>
                        {loading && (currentSection === 'my-products' || currentSection === 'customer-orders') ? (
                            <div className="flex items-center justify-center h-96">
                                <div className="w-12 h-12 border-4 border-secondary border-t-transparent rounded-full animate-spin"></div>
                            </div>
                        ) : currentSection === 'summary' ? (
                            renderSummary()
                        ) : currentSection === 'finance' ? (
                            renderFinance()
                        ) : currentSection === 'store-profile' ? (
                            renderProfile()
                        ) : (
                            renderTable()
                        )}
                    </>
                )}
            </main>

            {/* Premium Add Product Modal */}
            {showAddModal && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-dark/60 backdrop-blur-md">
                    <div className="bg-white w-full max-w-2xl rounded-[48px] shadow-[0_40px_100px_rgba(0,0,0,0.4)] overflow-y-auto max-h-[90vh] animate-in fade-in zoom-in-95 duration-500 border border-white/10">
                        <div className="p-12 border-b border-gray-50 flex justify-between items-start bg-gray-50/30 backdrop-blur-xl">
                            <div>
                                <h3 className="text-3xl font-display font-bold text-dark tracking-tight">Expand Your Inventory</h3>
                                <p className="text-gray-400 font-medium text-lg mt-2">Publish a new premium listing to your digital storefront.</p>
                            </div>
                            <button onClick={() => setShowAddModal(false)} className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-gray-400 hover:bg-red-50 hover:text-red-500 transition-all duration-300 shadow-sm border border-gray-100">
                                <Plus className="w-7 h-7 rotate-45" />
                            </button>
                        </div>
                        <form onSubmit={handleAddProduct} className="p-12 space-y-8 bg-white">
                            {error && (
                                <div className="bg-red-50 text-red-500 p-4 rounded-2xl text-xs font-bold border border-red-100">
                                    {error}
                                </div>
                            )}
                            <div className="grid grid-cols-2 gap-6">
                                <div className="col-span-2">
                                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] ml-2">Display Name</label>
                                    <input
                                        type="text"
                                        required
                                        value={newProduct.name}
                                        onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                                        className="w-full px-8 py-5 bg-gray-50 border border-transparent rounded-[24px] focus:outline-none focus:border-secondary focus:bg-white focus:shadow-xl focus:shadow-secondary/5 transition-all font-bold text-sm mt-3"
                                        placeholder="e.g. Masterwork Audio Headphones"
                                    />
                                </div>
                                <div>
                                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] ml-2">Price (LKR)</label>
                                    <input
                                        type="number"
                                        required
                                        value={newProduct.price}
                                        onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                                        className="w-full px-8 py-5 bg-gray-50 border border-transparent rounded-[24px] focus:outline-none focus:border-secondary focus:bg-white focus:shadow-xl focus:shadow-secondary/5 transition-all font-bold text-sm mt-3"
                                        placeholder="0.00"
                                    />
                                </div>
                                <div>
                                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] ml-2">Stock Inventory</label>
                                    <input
                                        type="number"
                                        required
                                        value={newProduct.countInStock}
                                        onChange={(e) => setNewProduct({ ...newProduct, countInStock: e.target.value })}
                                        className="w-full px-8 py-5 bg-gray-50 border border-transparent rounded-[24px] focus:outline-none focus:border-secondary focus:bg-white focus:shadow-xl focus:shadow-secondary/5 transition-all font-bold text-sm mt-3"
                                        placeholder="100"
                                    />
                                </div>
                                <div className="col-span-2">
                                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] ml-2">Product Category</label>
                                    <select
                                        required
                                        value={newProduct.category}
                                        onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                                        className="w-full px-8 py-5 bg-gray-50 border border-transparent rounded-[24px] focus:outline-none focus:border-secondary focus:bg-white focus:shadow-xl focus:shadow-secondary/5 transition-all font-bold text-sm mt-3 cursor-pointer appearance-none shadow-sm"
                                    >
                                        <option value="">Select a Category</option>
                                        {categories.map(cat => (
                                            <option key={cat._id} value={cat._id}>{cat.name}</option>
                                        ))}
                                    </select>
                                </div>
                                <div className="col-span-2">
                                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] ml-2">Product Narrative</label>
                                    <textarea
                                        rows="4"
                                        required
                                        value={newProduct.description}
                                        onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                                        className="w-full px-8 py-5 bg-gray-50 border border-transparent rounded-[24px] focus:outline-none focus:border-secondary focus:bg-white focus:shadow-xl focus:shadow-secondary/5 transition-all font-bold text-sm mt-3 resize-none leading-relaxed"
                                        placeholder="Describe the unique features and specifications..."
                                    ></textarea>
                                </div>
                                <div className="col-span-2 pt-4">
                                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] ml-2 mb-4 block">Product Media</label>
                                    <div className="flex items-center space-x-6">
                                        <div
                                            onClick={() => document.getElementById('product-image-upload').click()}
                                            className="w-40 h-40 bg-gray-50 border-2 border-dashed border-gray-100 rounded-[32px] flex flex-col items-center justify-center cursor-pointer hover:border-secondary hover:bg-secondary/5 transition-all duration-300 group overflow-hidden relative"
                                        >
                                            {newProduct.image ? (
                                                <img src={newProduct.image} alt="Preview" className="w-full h-full object-cover" />
                                            ) : (
                                                <>
                                                    <Camera className="w-8 h-8 text-gray-200 group-hover:text-secondary mb-2 transition-colors" />
                                                    <span className="text-[10px] font-bold text-gray-300 uppercase tracking-widest group-hover:text-secondary transition-colors">Upload High-Res</span>
                                                </>
                                            )}
                                        </div>
                                        <div className="flex-grow">
                                            <p className="text-xs text-gray-500 font-medium leading-relaxed">JPEG or PNG format. Minimum size 1200x1200px recommended for premium showcase and clarity.</p>
                                        </div>
                                    </div>
                                    <input type="file" id="product-image-upload" className="hidden" accept="image/*" onChange={(e) => handleImageUpload(e, 'add')} />
                                </div>
                            </div>
                            <div className="pt-10">
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full py-6 bg-dark text-white rounded-[24px] font-extrabold text-sm uppercase tracking-[0.3em] shadow-[0_25px_50px_rgba(0,0,0,0.15)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 disabled:opacity-50 flex items-center justify-center space-x-3"
                                >
                                    {loading ? (
                                        <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                                    ) : (
                                        <>
                                            <CheckCircle2 className="w-5 h-5 text-secondary" />
                                            <span>Publish Listing</span>
                                        </>
                                    )}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Premium Edit Product Modal */}
            {showEditModal && editProduct && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-dark/60 backdrop-blur-md">
                    <div className="bg-white w-full max-w-2xl rounded-[48px] shadow-[0_40px_100px_rgba(0,0,0,0.4)] overflow-y-auto max-h-[90vh] animate-in fade-in zoom-in-95 duration-500 border border-white/10">
                        <div className="p-12 border-b border-gray-50 flex justify-between items-start bg-gray-50/30 backdrop-blur-xl">
                            <div>
                                <h3 className="text-3xl font-display font-bold text-dark tracking-tight">Refine Listing</h3>
                                <p className="text-gray-400 font-medium text-lg mt-2">Adjust details for "{editProduct.name}"</p>
                            </div>
                            <button onClick={() => setShowEditModal(false)} className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-gray-400 hover:bg-red-50 hover:text-red-500 transition-all duration-300 border border-gray-100">
                                <Plus className="w-7 h-7 rotate-45" />
                            </button>
                        </div>
                        <form onSubmit={handleUpdateProduct} className="p-12 space-y-8 bg-white">
                            {error && (
                                <div className="bg-red-50 text-red-500 p-4 rounded-2xl text-xs font-bold border border-red-100">
                                    {error}
                                </div>
                            )}
                            <div className="grid grid-cols-2 gap-8">
                                <div className="col-span-2">
                                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] ml-2">Listing Title</label>
                                    <input
                                        type="text"
                                        required
                                        value={editProduct.name}
                                        onChange={(e) => setEditProduct({ ...editProduct, name: e.target.value })}
                                        className="w-full px-8 py-5 bg-gray-50 border border-transparent rounded-[24px] focus:outline-none focus:border-secondary focus:bg-white focus:shadow-xl focus:shadow-secondary/5 transition-all font-bold text-sm mt-3"
                                    />
                                </div>
                                <div>
                                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] ml-2">Price Point (LKR)</label>
                                    <input
                                        type="number"
                                        required
                                        value={editProduct.price}
                                        onChange={(e) => setEditProduct({ ...editProduct, price: e.target.value })}
                                        className="w-full px-8 py-5 bg-gray-50 border border-transparent rounded-[24px] focus:outline-none focus:border-secondary focus:bg-white focus:shadow-xl focus:shadow-secondary/5 transition-all font-bold text-sm mt-3"
                                    />
                                </div>
                                <div>
                                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] ml-2">Available Stock</label>
                                    <input
                                        type="number"
                                        required
                                        value={editProduct.countInStock}
                                        onChange={(e) => setEditProduct({ ...editProduct, countInStock: e.target.value })}
                                        className="w-full px-8 py-5 bg-gray-50 border border-transparent rounded-[24px] focus:outline-none focus:border-secondary focus:bg-white focus:shadow-xl focus:shadow-secondary/5 transition-all font-bold text-sm mt-3"
                                    />
                                </div>
                                <div className="col-span-2">
                                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] ml-2">Category Segment</label>
                                    <select
                                        required
                                        value={editProduct.category}
                                        onChange={(e) => setEditProduct({ ...editProduct, category: e.target.value })}
                                        className="w-full px-8 py-5 bg-gray-50 border border-transparent rounded-[24px] focus:outline-none focus:border-secondary focus:bg-white focus:shadow-xl focus:shadow-secondary/5 transition-all font-bold text-sm mt-3 cursor-pointer appearance-none"
                                    >
                                        <option value="">Select Category</option>
                                        {categories.map(cat => (
                                            <option key={cat._id} value={cat._id}>{cat.name}</option>
                                        ))}
                                    </select>
                                </div>
                                <div className="col-span-2">
                                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] ml-2">Product Description</label>
                                    <textarea
                                        rows="4"
                                        required
                                        value={editProduct.description}
                                        onChange={(e) => setEditProduct({ ...editProduct, description: e.target.value })}
                                        className="w-full px-8 py-5 bg-gray-50 border border-transparent rounded-[24px] focus:outline-none focus:border-secondary focus:bg-white focus:shadow-xl focus:shadow-secondary/5 transition-all font-bold text-sm mt-3 resize-none leading-relaxed"
                                    ></textarea>
                                </div>
                                <div className="col-span-2 pt-4">
                                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] ml-2 mb-4 block">Product Asset</label>
                                    <div className="flex items-center space-x-6">
                                        <div className="w-40 h-40 bg-gray-50 rounded-[32px] border-2 border-dashed border-gray-100 flex items-center justify-center overflow-hidden group shadow-sm hover:border-secondary transition-all cursor-pointer relative" onClick={() => document.getElementById('product-image-edit').click()}>
                                            {editProduct.image ? (
                                                <img src={editProduct.image} alt="Preview" className="w-full h-full object-cover" />
                                            ) : (
                                                <Package className="w-10 h-10 text-gray-200 group-hover:text-secondary transition-colors" />
                                            )}
                                            <div className="absolute inset-0 bg-dark/60 text-white opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-[10px] font-bold uppercase tracking-widest backdrop-blur-sm">Update</div>
                                        </div>
                                        <div className="flex-grow">
                                            <p className="text-xs text-gray-500 font-medium leading-relaxed mb-4">Update the high-resolution showcase image for better conversion.</p>
                                            <button
                                                type="button"
                                                onClick={() => document.getElementById('product-image-edit').click()}
                                                className="px-8 py-3 bg-gray-100 text-dark rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-dark hover:text-white transition-all shadow-sm flex items-center space-x-2"
                                            >
                                                <Camera className="w-4 h-4" />
                                                <span>Upload News Image</span>
                                            </button>
                                            <input type="file" id="product-image-edit" className="hidden" accept="image/*" onChange={(e) => handleImageUpload(e, 'edit')} />
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="flex gap-6 pt-10">
                                <button
                                    type="button"
                                    onClick={() => setShowEditModal(false)}
                                    className="flex-1 py-5 bg-gray-100 text-gray-500 rounded-[22px] font-bold hover:bg-gray-200 transition-all text-xs uppercase tracking-widest"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="flex-[2] py-5 bg-dark text-white rounded-[22px] font-extrabold text-xs uppercase tracking-[0.3em] shadow-[0_20px_40px_rgba(0,0,0,0.1)] hover:scale-[1.02] active:scale-[0.98] transition-all"
                                >
                                    Save Changes
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
            {/* Withdraw Modal */}
            {showWithdrawModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark/40 backdrop-blur-sm">
                    <div className="bg-white w-full max-w-md rounded-[40px] shadow-2xl animate-in fade-in zoom-in duration-300">
                        <div className="p-10 border-b border-gray-50 flex justify-between items-center">
                            <h3 className="text-2xl font-display font-bold text-dark">Withdraw Funds</h3>
                            <button onClick={() => setShowWithdrawModal(false)} className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-gray-400 hover:bg-gray-100 transition-all">
                                <Plus className="w-5 h-5 rotate-45" />
                            </button>
                        </div>
                        <form onSubmit={handleWithdraw} className="p-10 space-y-6">
                            <div>
                                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Amount to Withdraw (Rs.)</label>
                                <input
                                    type="number"
                                    required
                                    min="1"
                                    max={stats?.availableBalance || stats?.revenue || 0}
                                    value={withdrawAmount}
                                    onChange={(e) => setWithdrawAmount(e.target.value)}
                                    className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:border-secondary transition-all font-display text-2xl font-bold mt-2"
                                    placeholder="0.00"
                                />
                                <p className="text-[10px] text-gray-400 font-bold mt-2 ml-1">Available: Rs. {stats?.availableBalance || stats?.revenue || 0}</p>
                            </div>
                            <button
                                type="submit"
                                disabled={loading || !withdrawAmount || Number(withdrawAmount) > (stats?.availableBalance || stats?.revenue || 0)}
                                className="w-full py-4 bg-secondary text-white rounded-2xl font-bold shadow-xl shadow-secondary/20 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50"
                            >
                                Confirm Withdrawal
                            </button>
                        </form>
                    </div>
                </div>
            )}

            {/* Premium Reports Modal */}
            {showReportsModal && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-dark/60 backdrop-blur-md">
                    <div className="bg-white w-full max-w-5xl rounded-[48px] shadow-[0_45px_100px_rgba(0,0,0,0.4)] overflow-y-auto max-h-[90vh] animate-in fade-in zoom-in-95 duration-500 border border-white/10">
                        <div className="p-14 border-b border-gray-50 flex justify-between items-start bg-gray-50/30 backdrop-blur-xl">
                            <div>
                                <h3 className="text-4xl font-display font-bold text-dark tracking-tight">Enterprise Analytics</h3>
                                <p className="text-gray-400 font-medium text-lg mt-3">High-level strategic performance review and data extraction.</p>
                            </div>
                            <button onClick={() => setShowReportsModal(false)} className="w-16 h-16 bg-white rounded-[22px] shadow-sm flex items-center justify-center text-gray-400 hover:bg-red-50 hover:text-red-500 transition-all duration-300 border border-gray-100">
                                <Plus className="w-8 h-8 rotate-45" />
                            </button>
                        </div>
                        <div className="p-14 space-y-16 bg-white">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                                {[
                                    { label: 'Settled Payouts', value: stats?.totalWithdrawn || 0, color: 'text-secondary' },
                                    { label: 'Gross Revenue', value: stats?.revenue || 0, color: 'text-dark' },
                                    { label: 'Economic Impact', value: (stats?.revenue || 0) * 1.2, color: 'text-dark' }, // Mock stat for impact
                                ].map((stat, i) => (
                                    <div key={i} className="p-10 bg-[#f8fafc] rounded-[40px] border border-gray-100/50 group hover:shadow-xl hover:-translate-y-1 transition-all duration-500">
                                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.3em] mb-4">{stat.label}</p>
                                        <h4 className={`text-3xl font-display font-bold ${stat.color}`}>Rs. {stat.value.toLocaleString()}</h4>
                                    </div>
                                ))}
                            </div>

                            <div className="bg-[#f8fafc] p-12 rounded-[48px] border border-gray-100/50">
                                <div className="flex justify-between items-center mb-12">
                                    <h4 className="text-2xl font-bold text-dark tracking-tight">Fiscal Trajectory</h4>
                                    <button className="px-6 py-3 bg-white border border-gray-100 rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-dark hover:text-white transition-all shadow-sm">Download PDF Report</button>
                                </div>
                                <div className="space-y-10">
                                    {reports.length === 0 ? (
                                        <div className="text-center py-20 bg-white/50 rounded-[32px] border border-dashed border-gray-200">
                                            <p className="text-gray-400 font-bold uppercase tracking-[0.2em] text-xs px-2">Market data initialization in progress...</p>
                                        </div>
                                    ) : (
                                        reports.map((r, i) => (
                                            <div key={i} className="flex items-center space-x-8 group">
                                                <div className="w-24 text-sm font-bold text-gray-400 uppercase tracking-widest group-hover:text-dark transition-colors">{r.month}</div>
                                                <div className="flex-grow h-6 bg-white rounded-full overflow-hidden border border-gray-50 shadow-inner">
                                                    <div
                                                        className="h-full bg-gradient-to-r from-secondary to-secondary/70 rounded-full transition-all duration-1000 ease-out"
                                                        style={{ width: `${Math.min(100, (r.revenue / (stats?.revenue || 1)) * 100)}%` }}
                                                    ></div>
                                                </div>
                                                <div className="w-40 text-right font-display font-bold text-dark text-xl group-hover:text-secondary transition-colors">Rs. {r.revenue.toLocaleString()}</div>
                                            </div>
                                        ))
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default VendorDashboard;
