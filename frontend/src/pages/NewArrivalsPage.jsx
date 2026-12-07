import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';

const NewArrivalsPage = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchNewProducts = async () => {
            setLoading(true);
            try {
                const { data } = await axios.get('http://localhost:5000/api/products?sort=newest&limit=6');
                setProducts(data);
            } catch (error) {
                console.error('Error fetching new arrivals', error);
            } finally {
                setLoading(false);
            }
        };
        fetchNewProducts();
        if (window.lucide) window.lucide.createIcons();
    }, []);

    return (
        <div className="bg-white min-h-screen">
            {/* Header section with animated entrance */}
            <div className="bg-dark py-24 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-primary/20 via-transparent to-secondary/20"></div>
                <div className="container mx-auto px-4 relative z-10 text-center">
                    <div className="inline-block px-4 py-1 bg-white/10 text-white rounded-full text-xs font-bold uppercase tracking-[0.3em] mb-6 backdrop-blur-md">
                        The Latest Dropped
                    </div>
                    <h1 className="text-6xl md:text-8xl font-display font-bold text-white mb-8 tracking-tighter">
                        NEW <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">ARRIVALS</span>
                    </h1>
                    <p className="text-xl text-gray-400 max-w-2xl mx-auto font-medium">
                        Just arrived and ready for your collection. Discover the freshest
                        trends from our premium multi-vendor global network.
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-4 py-24">
                <div className="flex flex-col md:flex-row justify-between items-center mb-16 space-y-6 md:space-y-0 text-center md:text-left">
                    <div>
                        <h2 className="text-3xl font-display font-bold text-dark mb-2">February '24 Drop</h2>
                        <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">Fresh from verified vendors</p>
                    </div>
                    <div className="flex space-x-6">
                        <button className="text-sm font-bold text-gray-400 hover:text-primary transition-colors underline underline-offset-8">Featured</button>
                        <button className="text-sm font-bold text-dark border-b-2 border-primary pb-1">Price: Low to High</button>
                        <button className="text-sm font-bold text-gray-400 hover:text-primary transition-colors">Rating</button>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
                    {products.map((product, i) => (
                        <div key={product._id} className="relative group">
                            {/* NEW Spotlight Badge */}
                            <div className="absolute -top-4 -left-4 z-20 bg-primary text-white text-[10px] font-bold px-4 py-1.5 rounded-full shadow-xl shadow-primary/30 uppercase tracking-[0.2em] transform -rotate-12">
                                New Drop
                            </div>
                            <ProductCard product={product} />
                        </div>
                    ))}
                </div>

                {/* Promotional Banner */}
                <div className="mt-32 p-12 md:p-20 bg-gray-50 rounded-[60px] border border-gray-100 flex flex-col items-center text-center">
                    <div className="w-20 h-20 bg-white rounded-3xl shadow-xl flex items-center justify-center mb-10 text-primary">
                        <i data-lucide="bell-ring" className="w-10 h-10 animate-swing"></i>
                    </div>
                    <h3 className="text-4xl font-display font-bold text-dark mb-6">Never miss a drop again.</h3>
                    <p className="text-gray-500 max-w-lg mb-10 text-lg">Join our newsletter to get instant notifications when new premium products are released.</p>
                    <div className="flex w-full max-w-md">
                        <input type="email" placeholder="Your best email" className="flex-grow bg-white border border-gray-100 rounded-l-2xl px-6 py-4 focus:outline-none focus:border-primary transition-colors font-medium shadow-sm" />
                        <button className="px-8 py-4 bg-primary text-white rounded-r-2xl font-bold shadow-xl shadow-primary/20 hover:scale-105 transition-all">Notify Me</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default NewArrivalsPage;
