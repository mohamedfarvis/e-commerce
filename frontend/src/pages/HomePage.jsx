import React, { useState, useEffect } from 'react';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import {
    Zap,
    Shirt,
    Home,
    Sparkles,
    Package,
    Trophy
} from 'lucide-react';

const HomePage = () => {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [banners, setBanners] = useState([]);
    const [currentBannerImage, setCurrentBannerImage] = useState(0);
    const navigate = useNavigate();

    const defaultBannerImages = [
        { image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1000&auto=format&fit=crop", title: "Style Today.", offerText: "Special Offer / New Arrival", link: "/products" },
        { image: "https://static.vecteezy.com/system/resources/thumbnails/059/958/723/small/creative-promotional-banner-for-sneaker-brand-sneakers-in-abstract-background-shoes-sale-banner-for-social-media-post-shoe-on-sale-slider-for-e-commerce-websites-or-social-media-readymade-banner-vector.jpg", title: "Sneaker Drop", offerText: "Limited Edition", link: "/products" },
        { image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?q=80&w=1000&auto=format&fit=crop", title: "Urban Wear", offerText: "Up to 50% Off", link: "/products" }
    ];

    const displayBanners = banners.length > 0 ? banners : defaultBannerImages;

    const iconMap = {
        'zap': Zap,
        'shirt': Shirt,
        'home': Home,
        'sparkles': Sparkles,
        'package': Package,
        'sports': Trophy
    };

    useEffect(() => {
        const fetchData = async () => {
            try {
                const { data: prodData } = await axios.get('http://localhost:5000/api/products');
                const { data: catData } = await axios.get('http://localhost:5000/api/categories');

                setProducts(prodData.slice(0, 8)); // Show only top 8 on home

                // Map category icons if needed
                const nameToIconKey = {
                    'Electronics': 'zap',
                    'Fashion': 'shirt',
                    'Home & Kitchen': 'home',
                    'Beauty': 'sparkles',
                    'Sports': 'sports',
                };

                setCategories(catData.map(cat => ({
                    ...cat,
                    iconKey: nameToIconKey[cat.name] || 'package'
                })));

                const { data: bannerData } = await axios.get('http://localhost:5000/api/banners');
                if (bannerData && bannerData.length > 0) {
                    setBanners(bannerData);
                }
            } catch (error) {
                console.error('Error fetching data', error);
            }
        };
        fetchData();
    }, []);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentBannerImage((prev) => (prev + 1) % displayBanners.length);
        }, 3000);
        return () => clearInterval(timer);
    }, [displayBanners.length]);

    return (
        <div className="pb-20">
            <Hero />

            {/* Categories Strip */}
            <div className="container mx-auto px-4 -mt-16 relative z-20">
                <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
                    {categories.map((cat, i) => {
                        const IconComponent = iconMap[cat.iconKey] || Package;
                        return (
                            <div
                                key={i}
                                onClick={() => navigate(`/products?category=${cat._id}`)}
                                className="bg-white p-8 rounded-[32px] shadow-xl border border-gray-100 flex flex-col items-center group hover:bg-primary transition-all duration-300 transform hover:-translate-y-2 cursor-pointer"
                            >
                                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-white/20 transition-colors">
                                    <IconComponent className="text-primary w-8 h-8 group-hover:text-white" />
                                </div>
                                <h3 className="text-xl font-bold text-dark group-hover:text-white text-center">{cat.name}</h3>
                                <p className="text-xs text-gray-400 group-hover:text-white/70 font-bold uppercase tracking-widest mt-1 text-center">Explore All</p>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Promotional Banner */}
            <div className="container mx-auto px-4 mt-20">
                <div className="bg-gradient-to-r from-dark to-primary/90 rounded-[40px] p-8 md:p-12 relative overflow-hidden shadow-2xl flex flex-col md:flex-row items-center justify-between">
                    {/* Decorative Elements */}
                    <div className="absolute top-0 right-0 w-1/2 h-full bg-white/5 skew-x-12 transform origin-top"></div>
                    <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-primary/30 rounded-full blur-3xl"></div>

                    {/* Text Content */}
                    <div className="relative z-10 md:w-1/2 mb-10 md:mb-0 pl-4 md:pl-8">
                        {displayBanners[currentBannerImage]?.offerText && (
                            <span className="inline-block px-4 py-1.5 bg-white/10 text-white rounded-full text-xs font-bold uppercase tracking-widest mb-6 border border-white/20 backdrop-blur-md">
                                {displayBanners[currentBannerImage].offerText}
                            </span>
                        )}
                        <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-6 leading-tight">
                            Elevate Your <br />
                            <span className="text-primary-light italic text-green-300">
                                {displayBanners[currentBannerImage]?.title || "Style Today."}
                            </span>
                        </h2>
                        <p className="text-white/80 text-lg mb-8 max-w-md font-medium leading-relaxed">
                            Discover the latest exclusive trends. Shop our premium new arrivals collection before it's gone!
                        </p>
                        <button
                            onClick={() => navigate(displayBanners[currentBannerImage]?.link || '/products')}
                            className="px-8 py-4 bg-white text-dark rounded-2xl font-bold hover:scale-105 active:scale-95 transition-all shadow-xl flex items-center space-x-3 w-max group"
                        >
                            <span>Shop the Collection</span>
                            <Sparkles className="w-5 h-5 text-primary group-hover:rotate-12 transition-transform" />
                        </button>
                    </div>

                    {/* Image Container (Dynamic Slider) */}
                    <div className="relative z-10 md:w-5/12 aspect-[4/3] w-full rounded-3xl overflow-hidden shadow-2xl border-4 border-white/10 group bg-dark/50">
                        {displayBanners.map((banner, idx) => (
                            <img
                                key={idx}
                                src={banner.image}
                                alt={banner.title || `Offer ${idx + 1}`}
                                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${idx === currentBannerImage ? 'opacity-100 scale-105' : 'opacity-0 scale-100'
                                    }`}
                            />
                        ))}

                        {/* Slider Indicators */}
                        <div className="absolute bottom-6 left-0 right-0 flex justify-center space-x-2 z-20">
                            {displayBanners.map((_, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setCurrentBannerImage(idx)}
                                    className={`w-2 h-2 rounded-full transition-all duration-300 ${idx === currentBannerImage ? 'bg-primary w-6' : 'bg-white/50 hover:bg-white'
                                        }`}
                                />
                            ))}
                        </div>

                        <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-transparent to-transparent pointer-events-none z-10"></div>
                        <div className="absolute bottom-6 left-6 right-6 z-20">
                            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-4 flex justify-between items-center transition-transform hover:scale-[1.02]">
                                <div>
                                    <p className="text-white font-bold text-sm">Members Exclusive</p>
                                    <p className="text-white/70 text-xs font-medium">Extra 10% Off applied</p>
                                </div>
                                <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-lg">
                                    <Trophy className="text-primary w-5 h-5" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Featured Products */}
            <div className="container mx-auto px-4 mt-24">
                <div className="flex justify-between items-end mb-12">
                    <div>
                        <h2 className="text-4xl font-display font-bold text-dark mb-4">Trending Now</h2>
                        <div className="h-1.5 w-24 bg-primary rounded-full"></div>
                    </div>
                    <button className="text-primary font-bold hover:underline">View All Collection</button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
                    {products.map(product => (
                        <ProductCard key={product._id} product={product} />
                    ))}
                </div>
            </div>

            {/* Newsletter Reveal */}
            <div className="container mx-auto px-4 mt-32">
                <div className="bg-secondary rounded-[40px] p-12 md:p-20 relative overflow-hidden shadow-2xl shadow-secondary/30">
                    <div className="absolute top-0 right-0 w-1/3 h-full bg-white/5 skew-x-12"></div>
                    <div className="relative z-10 max-w-2xl">
                        <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">Get 20% Off Your First Order</h2>
                        <p className="text-white/70 text-lg mb-10">Join our community of 50,000+ happy shoppers and stay updated with the latest trends.</p>
                        <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                            <input
                                type="email"
                                placeholder="name@example.com"
                                className="bg-white/10 border border-white/20 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-white transition-colors w-full sm:w-80"
                            />
                            <button className="bg-white text-secondary px-8 py-4 rounded-2xl font-bold hover:scale-105 transition-all">
                                Subscribe Now
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HomePage;
