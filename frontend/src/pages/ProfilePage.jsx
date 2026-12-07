import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import axios from 'axios';
import {
    Package,
    Wallet,
    Star,
    Camera,
    Mail,
    Phone,
    User as UserIcon,
    Save,
    X,
    CheckCircle,
    Heart
} from 'lucide-react';

const ProfilePage = () => {
    const { userInfo, updateUser } = useAuth();
    const [isEditing, setIsEditing] = useState(false);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });
    const [formData, setFormData] = useState({
        name: userInfo?.name || '',
        email: userInfo?.email || '',
        phoneNumber: userInfo?.phoneNumber || '',
        password: '',
        confirmPassword: ''
    });

    if (!userInfo) return <div className="p-20 text-center">Please login to view profile</div>;

    const handleImageUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const formData = new FormData();
        formData.append('image', file);

        setLoading(true);
        try {
            const configUpload = {
                headers: {
                    'Content-Type': 'multipart/form-data',
                    Authorization: `Bearer ${userInfo.token}`
                }
            };

            const { data: uploadData } = await axios.post('http://localhost:5000/api/upload', formData, configUpload);

            // Now update user profile with new avatar URL
            const configUpdate = {
                headers: {
                    Authorization: `Bearer ${userInfo.token}`
                }
            };

            const { data: updatedUser } = await axios.put('http://localhost:5000/api/users/profile', {
                avatar: uploadData.url
            }, configUpdate);

            updateUser(updatedUser);
            setMessage({ type: 'success', text: 'Avatar updated successfully!' });
        } catch (error) {
            setMessage({
                type: 'error',
                text: error.response?.data?.message || 'Failed to upload image'
            });
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage({ type: '', text: '' });

        if (formData.password && formData.password !== formData.confirmPassword) {
            setMessage({ type: 'error', text: 'Passwords do not match' });
            setLoading(false);
            return;
        }

        try {
            const config = {
                headers: {
                    Authorization: `Bearer ${userInfo.token}`
                }
            };

            const { data } = await axios.put('http://localhost:5000/api/users/profile', {
                name: formData.name,
                email: formData.email,
                phoneNumber: formData.phoneNumber,
                password: formData.password || undefined
            }, config);

            updateUser(data);
            setMessage({ type: 'success', text: 'Profile updated successfully!' });
            setIsEditing(false);
        } catch (error) {
            setMessage({
                type: 'error',
                text: error.response?.data?.message || 'Failed to update profile'
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container mx-auto px-4 py-24">
            <div className="max-w-4xl mx-auto bg-white rounded-[40px] shadow-2xl border border-gray-100 overflow-hidden">
                {/* Header Banner */}
                <div className="bg-primary h-48 relative">
                    <div className="absolute -bottom-16 left-12 group cursor-pointer" onClick={() => document.getElementById('avatar-input').click()}>
                        <img
                            src={userInfo.avatar || 'https://www.gravatar.com/avatar/00000000000000000000000000000000?d=mp&f=y'}
                            alt="Profile"
                            className="w-32 h-32 rounded-3xl border-4 border-white shadow-xl object-cover"
                        />
                        <div className="absolute inset-0 bg-black/20 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                            <Camera className="text-white w-8 h-8" />
                        </div>
                        <input
                            type="file"
                            id="avatar-input"
                            className="hidden"
                            accept="image/*"
                            onChange={handleImageUpload}
                        />
                    </div>
                </div>

                <div className="pt-20 px-12 pb-12">
                    {/* Feedback Message */}
                    {message.text && (
                        <div className={`mb-8 p-4 rounded-2xl flex items-center space-x-3 animate-in fade-in slide-in-from-top-4 duration-300 ${message.type === 'success' ? 'bg-green-50 text-green-600 border border-green-100' : 'bg-red-50 text-red-600 border border-red-100'
                            }`}>
                            {message.type === 'success' ? <CheckCircle className="w-5 h-5" /> : <X className="w-5 h-5" />}
                            <span className="font-bold text-sm">{message.text}</span>
                        </div>
                    )}

                    <div className="flex justify-between items-start mb-12">
                        {!isEditing ? (
                            <>
                                <div>
                                    <h1 className="text-4xl font-display font-bold text-dark mb-2">{userInfo.name}</h1>
                                    <div className="flex flex-col space-y-2">
                                        <div className="flex items-center text-gray-400 font-medium">
                                            <Mail className="w-4 h-4 mr-2" />
                                            {userInfo.email}
                                        </div>
                                        {userInfo.phoneNumber && (
                                            <div className="flex items-center text-gray-400 font-medium">
                                                <Phone className="w-4 h-4 mr-2" />
                                                {userInfo.phoneNumber}
                                            </div>
                                        )}
                                    </div>
                                    <span className="inline-block mt-4 px-4 py-1.5 bg-secondary/10 text-secondary rounded-full text-xs font-bold uppercase tracking-widest">
                                        {userInfo.role} Account
                                    </span>
                                </div>
                                <button
                                    onClick={() => setIsEditing(true)}
                                    className="px-8 py-3 border-2 border-primary text-primary rounded-2xl font-bold hover:bg-primary hover:text-white transition-all shadow-lg shadow-primary/5 active:scale-95"
                                >
                                    Edit Profile
                                </button>
                            </>
                        ) : (
                            <div className="w-full">
                                <div className="flex justify-between items-center mb-10">
                                    <h2 className="text-3xl font-display font-bold text-dark">Edit Your Profile</h2>
                                    <button
                                        onClick={() => setIsEditing(false)}
                                        className="p-3 bg-gray-100 text-gray-500 rounded-2xl hover:bg-gray-200 transition-all active:scale-95"
                                    >
                                        <X className="w-6 h-6" />
                                    </button>
                                </div>

                                <form onSubmit={handleSubmit} className="space-y-8">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Full Name</label>
                                            <div className="relative group">
                                                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors">
                                                    <UserIcon className="w-5 h-5" />
                                                </div>
                                                <input
                                                    type="text"
                                                    name="name"
                                                    value={formData.name}
                                                    onChange={handleChange}
                                                    className="w-full pl-12 pr-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:border-primary focus:bg-white transition-all text-dark font-medium shadow-sm"
                                                    required
                                                />
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Phone Number</label>
                                            <div className="relative group">
                                                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors">
                                                    <Phone className="w-5 h-5" />
                                                </div>
                                                <input
                                                    type="text"
                                                    name="phoneNumber"
                                                    value={formData.phoneNumber}
                                                    onChange={handleChange}
                                                    className="w-full pl-12 pr-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:border-primary focus:bg-white transition-all text-dark font-medium shadow-sm"
                                                />
                                            </div>
                                        </div>

                                        <div className="space-y-2 md:col-span-2">
                                            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Email Address</label>
                                            <div className="relative group">
                                                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors">
                                                    <Mail className="w-5 h-5" />
                                                </div>
                                                <input
                                                    type="email"
                                                    name="email"
                                                    value={formData.email}
                                                    onChange={handleChange}
                                                    className="w-full pl-12 pr-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:border-primary focus:bg-white transition-all text-dark font-medium shadow-sm"
                                                    required
                                                />
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">New Password (Optional)</label>
                                            <input
                                                type="password"
                                                name="password"
                                                value={formData.password}
                                                onChange={handleChange}
                                                placeholder="Leave blank to keep current"
                                                className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:border-primary focus:bg-white transition-all text-dark font-medium shadow-sm"
                                            />
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Confirm Password</label>
                                            <input
                                                type="password"
                                                name="confirmPassword"
                                                value={formData.confirmPassword}
                                                onChange={handleChange}
                                                className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:border-primary focus:bg-white transition-all text-dark font-medium shadow-sm"
                                            />
                                        </div>
                                    </div>

                                    <div className="flex space-x-4 pt-4">
                                        <button
                                            type="submit"
                                            disabled={loading}
                                            className="flex-grow py-4 bg-primary text-white rounded-2xl font-bold shadow-xl shadow-primary/20 hover:bg-primary-dark transition-all active:scale-95 disabled:opacity-50 flex items-center justify-center space-x-2"
                                        >
                                            {loading ? (
                                                <div className="w-6 h-6 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                                            ) : (
                                                <>
                                                    <Save className="w-5 h-5" />
                                                    <span>Save Changes</span>
                                                </>
                                            )}
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setIsEditing(false)}
                                            className="px-10 py-4 bg-gray-100 text-gray-500 rounded-2xl font-bold hover:bg-gray-200 transition-all active:scale-95"
                                        >
                                            Cancel
                                        </button>
                                    </div>
                                </form>
                            </div>
                        )}
                    </div>

                    {!isEditing && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                            <div className="p-8 bg-gray-50 rounded-3xl border border-gray-100 group hover:bg-white hover:shadow-xl transition-all duration-300">
                                <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-6 text-secondary group-hover:bg-secondary group-hover:text-white transition-colors">
                                    <Wallet className="w-6 h-6" />
                                </div>
                                <h4 className="text-2xl font-display font-bold text-dark mb-1">
                                    Rs. {userInfo.walletBalance?.toLocaleString() || '0'}
                                </h4>
                                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Wallet Balance</p>
                            </div>
                            <div className="p-8 bg-gray-50 rounded-3xl border border-gray-100 group hover:bg-white hover:shadow-xl transition-all duration-300">
                                <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-6 text-accent group-hover:bg-accent group-hover:text-white transition-colors">
                                    <Star className="w-6 h-6" />
                                </div>
                                <h4 className="text-2xl font-display font-bold text-dark mb-1">
                                    {userInfo.coins?.toLocaleString() || '0'}
                                </h4>
                                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Available Coins</p>
                            </div>
                            <Link to="/wishlist" className="p-8 bg-gray-50 rounded-3xl border border-gray-100 group hover:bg-white hover:shadow-xl transition-all duration-300 block">
                                <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-6 text-red-500 group-hover:bg-red-500 group-hover:text-white transition-colors">
                                    <Heart className="w-6 h-6" />
                                </div>
                                <h4 className="text-2xl font-display font-bold text-dark mb-1">My Wishlist</h4>
                                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">View saved items</p>
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProfilePage;
