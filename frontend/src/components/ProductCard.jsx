import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import {
    Heart,
    Star,
    ShoppingCart
} from 'lucide-react';

const ProductCard = ({ product }) => {
    const { userInfo } = useAuth();
    const navigate = useNavigate();

    const handleWishlist = async (e) => {
        e.preventDefault();
        if (!userInfo) {
            navigate('/login');
        } else {
            try {
                const config = {
                    headers: {
                        Authorization: `Bearer ${userInfo.token}`
                    }
                };
                await axios.post(`http://localhost:5000/api/wishlist/${product._id}`, {}, config);
                alert('Added to Wishlist!');
            } catch (error) {
                console.error('Wishlist add error:', error.response?.data || error.message);
                if (error.response?.data?.message === 'Product already in wishlist') {
                    // Optionally handle removal if clicked again
                    try {
                        const config = {
                            headers: {
                                Authorization: `Bearer ${userInfo.token}`
                            }
                        };
                        await axios.delete(`http://localhost:5000/api/wishlist/${product._id}`, config);
                        alert('Removed from Wishlist!');
                    } catch (err) {
                        alert('Failed to remove from wishlist');
                    }
                } else {
                    alert(`Failed to add to wishlist: ${error.response?.data?.message || error.message}`);
                }
            }
        }
    };

    return (
        <div className="group bg-white rounded-3xl p-4 border border-gray-100 shadow-sm hover:shadow-2xl hover:border-primary/20 transition-all duration-500 transform hover:-translate-y-2 relative overflow-hidden">
            {/* Discount Badge */}
            {product.discount > 0 && (
                <div className="absolute top-4 left-4 z-10 bg-accent text-white px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-lg">
                    -{product.discount}% OFF
                </div>
            )}

            {/* Wishlist Button */}
            <button
                onClick={handleWishlist}
                className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center text-gray-400 hover:text-red-500 hover:scale-110 transition-all shadow-sm"
            >
                <Heart className="w-5 h-5" />
            </button>

            {/* Image Wrap */}
            <Link to={`/products/${product._id}`} className="block relative h-64 mb-6 overflow-hidden rounded-2xl bg-gray-50">
                <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
            </Link>

            {/* Content */}
            <div className="space-y-3 px-2">
                <div className="flex justify-between items-start">
                    <div>
                        <div className="flex items-center space-x-2 mb-1">
                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{product.brand}</p>
                            <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                            <p className="text-[10px] font-bold text-primary uppercase tracking-widest">{product.category?.name}</p>
                        </div>
                        <Link to={`/products/${product._id}`} className="text-lg font-bold text-dark group-hover:text-primary transition-colors line-clamp-1">
                            {product.name}
                        </Link>
                    </div>
                </div>

                <div className="flex items-center space-x-1">
                    <div className="flex text-accent">
                        {[...Array(5)].map((_, i) => (
                            <Star key={i} className={`w-3 h-3 ${i < Math.floor(product.rating) ? 'fill-current' : ''}`} />
                        ))}
                    </div>
                    <span className="text-[10px] font-bold text-gray-400">({product.numReviews})</span>
                </div>

                <div className="flex items-center justify-between pt-2">
                    <div className="flex flex-col">
                        <span className="text-2xl font-bold text-dark">Rs. {product.price}</span>
                        {product.discount > 0 && (
                            <span className="text-xs text-gray-400 line-through">Rs. {(product.price * (1 + product.discount / 100)).toFixed(0)}</span>
                        )}
                    </div>
                    <button
                        onClick={(e) => {
                            e.preventDefault();
                            const cartItems = JSON.parse(localStorage.getItem('cartItems') || '[]');
                            const existItem = cartItems.find(x => x._id === product._id);
                            if (existItem) {
                                existItem.qty = Number(existItem.qty) + 1;
                            } else {
                                cartItems.push({ ...product, qty: 1 });
                            }
                            localStorage.setItem('cartItems', JSON.stringify(cartItems));
                            alert(`${product.name} added to cart!`);
                            navigate('/cart');
                        }}
                        className="w-12 h-12 bg-dark group-hover:bg-primary text-white rounded-2xl flex items-center justify-center shadow-lg shadow-dark/20 group-hover:shadow-primary/30 transition-all transform group-hover:rotate-12"
                    >
                        <ShoppingCart className="w-5 h-5" strokeWidth={2.5} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
