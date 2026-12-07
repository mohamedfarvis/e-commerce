import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import {
    Bell,
    CheckCircle,
    ShoppingBag,
    Wallet,
    Info,
    Trash2,
    ArrowLeft,
    Clock
} from 'lucide-react';

const NotificationsPage = () => {
    const { userInfo } = useAuth();
    const [notifications, setNotifications] = useState([]);
    const [loading, setLoading] = useState(true);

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
            setLoading(false);
        } catch (error) {
            console.error('Error fetching notifications:', error);
            setLoading(false);
        }
    };

    const markAsRead = async (id) => {
        try {
            await axios.put(`http://localhost:5000/api/notifications/${id}/read`, {}, config);
            setNotifications(notifications.map(n => n._id === id ? { ...n, isRead: true } : n));
        } catch (error) {
            console.error('Error marking as read:', error);
        }
    };

    useEffect(() => {
        fetchNotifications();
    }, [userInfo]);

    const getIcon = (type) => {
        switch (type) {
            case 'order': return <ShoppingBag className="w-5 h-5" />;
            case 'payment': return <Wallet className="w-5 h-5" />;
            case 'promotion': return <Bell className="w-5 h-5" />;
            default: return <Info className="w-5 h-5" />;
        }
    };

    const getTypeColor = (type) => {
        switch (type) {
            case 'order': return 'bg-blue-50 text-blue-500';
            case 'payment': return 'bg-green-50 text-green-500';
            case 'promotion': return 'bg-purple-50 text-purple-500';
            default: return 'bg-gray-50 text-gray-400';
        }
    };

    if (loading) return (
        <div className="flex items-center justify-center min-h-[60vh]">
            <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        </div>
    );

    return (
        <div className="bg-gray-50 min-h-screen pt-12 pb-24">
            <div className="container mx-auto px-4 max-w-4xl">
                <header className="mb-10 flex items-center justify-between">
                    <div>
                        <Link to="/dashboard" className="inline-flex items-center text-gray-400 hover:text-primary mb-4 font-bold transition-colors">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Back to Dashboard
                        </Link>
                        <h1 className="text-4xl font-display font-bold text-dark flex items-center">
                            Notifications
                            <span className="ml-4 px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-bold uppercase tracking-widest">
                                {notifications.filter(n => !n.isRead).length} New
                            </span>
                        </h1>
                    </div>
                </header>

                <div className="bg-white rounded-[40px] shadow-sm border border-gray-100 overflow-hidden">
                    {notifications.length === 0 ? (
                        <div className="p-20 text-center">
                            <div className="w-20 h-20 bg-gray-50 rounded-3xl flex items-center justify-center mx-auto mb-6">
                                <Bell className="w-10 h-10 text-gray-200" />
                            </div>
                            <h3 className="text-xl font-bold text-dark mb-2">No notifications yet</h3>
                            <p className="text-gray-400 font-medium">We'll alert you when there's an update on your orders or account.</p>
                        </div>
                    ) : (
                        <div className="divide-y divide-gray-50">
                            {notifications.map((n) => (
                                <div
                                    key={n._id}
                                    className={`p-8 hover:bg-gray-50/50 transition-colors flex items-start space-x-6 relative ${!n.isRead ? 'bg-primary/5' : ''}`}
                                >
                                    {!n.isRead && <div className="absolute left-3 top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-primary rounded-full"></div>}

                                    <div className={`p-4 rounded-2xl shrink-0 ${getTypeColor(n.type)}`}>
                                        {getIcon(n.type)}
                                    </div>

                                    <div className="flex-grow">
                                        <div className="flex justify-between items-start mb-2">
                                            <h4 className={`text-lg font-bold text-dark ${!n.isRead ? 'font-display' : 'font-medium'}`}>
                                                {n.title}
                                            </h4>
                                            <span className="text-xs font-bold text-gray-400 flex items-center">
                                                <Clock className="w-3 h-3 mr-1" />
                                                {new Date(n.createdAt).toLocaleDateString()} at {new Date(n.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                            </span>
                                        </div>
                                        <p className="text-gray-500 font-medium leading-relaxed mb-4">
                                            {n.message}
                                        </p>

                                        {!n.isRead && (
                                            <button
                                                onClick={() => markAsRead(n._id)}
                                                className="text-xs font-bold text-primary uppercase tracking-widest hover:underline"
                                            >
                                                Mark as read
                                            </button>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default NotificationsPage;
