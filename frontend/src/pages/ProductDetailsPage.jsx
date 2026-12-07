import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { Truck, Star, ShoppingCart, Heart, ChevronRight } from 'lucide-react';

const ProductDetailsPage = () => {
    const { id } = useParams();
    const { userInfo } = useAuth();
    const navigate = useNavigate();
    const [qty, setQty] = useState(1);
    const [selectedImage, setSelectedImage] = useState(0);

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                setLoading(true);
                const { data } = await axios.get(`http://localhost:5000/api/products/${id}`);
                setProduct(data);
                setLoading(false);
            } catch (err) {
                setError(err.response?.data?.message || 'Product not found');
                setLoading(false);
            }
        };
        fetchProduct();
    }, [id]);

    const getDeliveryDate = () => {
        const today = new Date();
        const minDate = new Date(today);
        minDate.setDate(today.getDate() + 3);
        const maxDate = new Date(today);
        maxDate.setDate(today.getDate() + 5);

        const options = { month: 'short', day: 'numeric' };
        return `${minDate.toLocaleDateString('en-US', options)} - ${maxDate.toLocaleDateString('en-US', options)}`;
    };

    useEffect(() => {
        if (window.lucide) window.lucide.createIcons();
    }, []);

    const addToCartHandler = () => {
        const cartItems = JSON.parse(localStorage.getItem('cartItems') || '[]');
        const existItem = cartItems.find(x => x._id === product._id);
        if (existItem) {
            existItem.qty = Number(existItem.qty) + Number(qty);
            if (product.countInStock && existItem.qty > product.countInStock) {
                existItem.qty = product.countInStock;
            }
        } else {
            cartItems.push({ ...product, qty: Number(qty) });
        }
        localStorage.setItem('cartItems', JSON.stringify(cartItems));
        alert('Added to cart!');
        navigate('/cart');
    };

    const buyNowHandler = () => {
        if (!userInfo) {
            navigate('/login');
        } else {
            navigate('/cart');
        }
    };

    const wishlistHandler = async () => {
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

    if (loading) return (
        <div className="flex items-center justify-center min-h-screen">
            <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        </div>
    );

    if (error) return (
        <div className="flex flex-col items-center justify-center min-h-screen text-center px-4">
            <h2 className="text-3xl font-display font-bold text-dark mb-4">Oops! {error}</h2>
            <Link to="/" className="px-8 py-3 bg-primary text-white rounded-full font-bold">Back to Shopping</Link>
        </div>
    );

    if (!product) return null;

    const productImages = product.images && product.images.length > 0 ? product.images : [product.image];

    return (
        <div className="bg-white">
            <div className="container mx-auto px-4 py-12">
                {/* Breadcrumbs */}
                <nav className="flex mb-10 text-sm font-bold uppercase tracking-widest text-gray-400">
                    <Link to="/" className="hover:text-primary">Home</Link>
                    <span className="mx-3">/</span>
                    <Link to={`/products?category=${product.category?._id}`} className="hover:text-primary">{product.category?.name || 'Category'}</Link>
                    <span className="mx-3">/</span>
                    <span className="text-dark">{product.name}</span>
                </nav>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    {/* Image Gallery */}
                    <div className="space-y-6">
                        <div className="relative aspect-square rounded-[40px] overflow-hidden bg-gray-50 border border-gray-100 group">
                            <img
                                src={productImages[selectedImage]}
                                alt={product.name}
                                className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110"
                            />
                            {product.discount > 0 && (
                                <div className="absolute top-8 left-8 bg-accent text-white px-5 py-2 rounded-full font-bold shadow-xl">
                                    {product.discount}% OFF
                                </div>
                            )}
                        </div>
                        {productImages.length > 1 && (
                            <div className="grid grid-cols-4 gap-4">
                                {productImages.map((img, i) => (
                                    <button
                                        key={i}
                                        onClick={() => setSelectedImage(i)}
                                        className={`aspect-square rounded-2xl overflow-hidden border-2 transition-all ${selectedImage === i ? 'border-primary shadow-lg' : 'border-transparent opacity-60 hover:opacity-100'}`}
                                    >
                                        <img src={img} alt="" className="w-full h-full object-cover" />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Content Section */}
                    <div className="space-y-10">
                        <div>
                            <div className="flex items-center space-x-2 mb-4">
                                <span className="px-3 py-1 bg-gray-100 text-gray-500 rounded-lg text-[10px] font-bold uppercase tracking-widest border border-gray-200">
                                    {product.brand || 'Premium Brand'}
                                </span>
                                <div className="flex items-center space-x-1 ml-4 py-1 px-3 bg-accent/10 rounded-full">
                                    <Star className="w-3 h-3 text-accent fill-current" />
                                    <span className="text-xs font-bold text-accent">{product.rating || '5.0'}</span>
                                    <span className="text-xs text-gray-400">({product.numReviews || 0} Reviews)</span>
                                </div>
                            </div>
                            <h1 className="text-4xl md:text-5xl font-display font-bold text-dark leading-tight mb-6">
                                {product.name}
                            </h1>
                            <div className="flex items-end space-x-4">
                                <span className="text-4xl font-bold text-dark">Rs. {product.price}</span>
                                {product.discount > 0 && (
                                    <span className="text-xl text-gray-400 line-through mb-1">
                                        Rs. {(product.price * (1 + product.discount / 100)).toFixed(0)}
                                    </span>
                                )}
                            </div>
                        </div>

                        <p className="text-gray-500 leading-relaxed text-lg border-l-4 border-primary/20 pl-6 italic">
                            {product.description}
                        </p>

                        {/* Specs Grid */}
                        {product.specifications && product.specifications.length > 0 && (
                            <div className="grid grid-cols-2 gap-4">
                                {product.specifications.map((spec, i) => (
                                    <div key={i} className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">{spec.label}</p>
                                        <p className="text-dark font-bold">{spec.value}</p>
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* Quantity & Actions */}
                        <div className="pt-6 space-y-6">
                            <div className="flex items-center space-x-8">
                                <div className="bg-gray-100 rounded-2xl p-2 flex items-center space-x-4">
                                    <button
                                        onClick={() => setQty(Math.max(1, qty - 1))}
                                        className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center font-bold text-dark hover:text-primary transition-colors"
                                    >-</button>
                                    <span className="font-bold w-6 text-center">{qty}</span>
                                    <button
                                        onClick={() => setQty(Math.min(product.countInStock || 99, qty + 1))}
                                        className="w-10 h-10 bg-primary text-white rounded-xl shadow-md flex items-center justify-center font-bold"
                                    >+</button>
                                </div>
                                <span className="text-sm font-bold text-gray-400">
                                    {product.countInStock > 0 ? (
                                        <>Only <span className="text-red-500">{product.countInStock} items</span> left in stock!</>
                                    ) : (
                                        <span className="text-red-500">Out of Stock</span>
                                    )}
                                </span>
                            </div>

                            <div className="p-6 bg-primary/5 rounded-[32px] border border-primary/10 flex items-center space-x-6">
                                <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center shadow-lg shadow-primary/20">
                                    <Truck className="text-white w-6 h-6" />
                                </div>
                                <div>
                                    <p className="text-xs font-bold text-primary uppercase tracking-widest">Delivery Estimate</p>
                                    <h4 className="font-bold text-dark">Get it by {getDeliveryDate()}</h4>
                                </div>
                            </div>

                            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                                <button
                                    onClick={addToCartHandler}
                                    disabled={product.countInStock === 0}
                                    className="flex-grow py-5 bg-dark hover:bg-black text-white rounded-3xl font-bold text-lg shadow-2xl shadow-dark/20 transition-all flex items-center justify-center group overflow-hidden relative disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    <span className="relative z-10">Add to Cart</span>
                                    <div className="absolute inset-0 bg-primary transform translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
                                    <ShoppingCart className="ml-3 w-6 h-6 relative z-10" />
                                </button>
                                <button
                                    onClick={buyNowHandler}
                                    disabled={product.countInStock === 0}
                                    className="flex-grow py-5 bg-primary hover:bg-primary-dark text-white rounded-3xl font-bold text-lg shadow-2xl shadow-primary/20 transition-all flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    Buy Now
                                </button>
                                <button
                                    onClick={wishlistHandler}
                                    className="w-20 h-20 bg-gray-100 hover:bg-red-50 hover:text-red-500 text-gray-400 rounded-3xl transition-all flex items-center justify-center group"
                                >
                                    <Heart className="w-8 h-8 group-hover:scale-110 transition-transform" />
                                </button>
                            </div>
                        </div>

                        {/* Vendor Info Strip */}
                        {product.vendor && (
                            <div className="mt-12 p-6 bg-gray-900 rounded-[32px] flex items-center justify-between text-white">
                                <div className="flex items-center space-x-4">
                                    <div className="w-14 h-14 rounded-2xl border-2 border-white/10 bg-white/5 flex items-center justify-center overflow-hidden">
                                        {product.vendor.logo ? (
                                            <img src={product.vendor.logo} alt="" className="w-full h-full object-cover" />
                                        ) : (
                                            <span className="text-2xl font-bold text-primary">{product.vendor.storeName?.substring(0, 1)}</span>
                                        )}
                                    </div>
                                    <div>
                                        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Sold By</p>
                                        <h4 className="font-bold text-lg">{product.vendor.storeName}</h4>
                                    </div>
                                </div>
                                <div className="flex flex-col items-end">
                                    <div className="flex items-center space-x-1 text-accent mb-1">
                                        <Star className="w-4 h-4 fill-current" />
                                        <span className="font-bold">{product.vendor.rating || '5.0'}</span>
                                    </div>
                                    <Link to={`/vendor/${product.vendor._id}`} className="text-[10px] font-bold text-primary uppercase tracking-widest hover:underline">Visit Store</Link>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetailsPage;
