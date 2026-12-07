import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import ProductCard from '../components/ProductCard';
import { Heart, ShoppingBag, ArrowRight } from 'lucide-react';

const WishlistPage = () => {
    const { userInfo } = useAuth();
    const [wishlist, setWishlist] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchWishlist = async () => {
            if (!userInfo) return;
            try {
                setLoading(true);
                const config = {
                    headers: {
                        Authorization: `Bearer ${userInfo.token}`
                    }
                };
                const { data } = await axios.get('http://localhost:5000/api/wishlist', config);
                setWishlist(data);
                setLoading(false);
            } catch (err) {
                setError(err.response?.data?.message || 'Failed to fetch wishlist');
                setLoading(false);
            }
        };

        fetchWishlist();
    }, [userInfo]);

    if (loading) return (
        <div className="flex items-center justify-center min-h-[60vh]">
            <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        </div>
    );

    return (
        <div className="bg-gray-50 min-h-screen pt-12 pb-24">
            <div className="container mx-auto px-4">
                <header className="mb-12 text-center">
                    <div className="inline-flex items-center justify-center w-20 h-20 bg-red-50 text-red-500 rounded-[32px] mb-6 shadow-xl shadow-red-200/50">
                        <Heart className="w-10 h-10 fill-current" />
                    </div>
                    <h1 className="text-5xl font-display font-bold text-dark mb-4">My Wishlist</h1>
                    <p className="text-gray-400 font-medium max-w-lg mx-auto leading-relaxed">
                        Keep track of your favorite items and get them whenever you're ready.
                    </p>
                </header>

                {wishlist.length === 0 ? (
                    <div className="max-w-2xl mx-auto bg-white rounded-[40px] p-16 text-center border border-gray-100 shadow-sm overflow-hidden relative group">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-gray-50 rounded-full -mr-16 -mt-16 group-hover:bg-primary/5 transition-colors"></div>
                        <div className="w-24 h-24 bg-gray-50 rounded-3xl flex items-center justify-center mx-auto mb-8">
                            <ShoppingBag className="w-10 h-10 text-gray-300" />
                        </div>
                        <h2 className="text-2xl font-bold text-dark mb-4">Your wishlist is empty</h2>
                        <p className="text-gray-400 mb-10 font-medium">Explore our store and tap the heart icon to save products here!</p>
                        <Link to="/products" className="inline-flex items-center space-x-3 px-10 py-4 bg-primary text-white rounded-2xl font-bold shadow-xl shadow-primary/20 hover:scale-105 active:scale-95 transition-all">
                            <span>Browse Products</span>
                            <ArrowRight className="w-5 h-5" />
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                        {wishlist.map(product => (
                            <ProductCard key={product._id} product={product} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default WishlistPage;
