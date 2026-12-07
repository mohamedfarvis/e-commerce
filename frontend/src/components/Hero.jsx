import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Zap } from 'lucide-react';

const Hero = () => {
    return (
        <section className="relative h-[600px] flex items-center overflow-hidden bg-dark">
            {/* Background Accent */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/10 to-transparent"></div>
            <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-secondary/10 rounded-full blur-3xl"></div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="max-w-2xl text-white">
                    <span className="inline-block px-4 py-1.5 bg-primary/20 text-primary border border-primary/30 rounded-full text-xs font-bold uppercase tracking-wider mb-6 animate-pulse">
                        Mega Sale is Live!
                    </span>
                    <h1 className="text-6xl md:text-7xl font-display font-bold leading-tight mb-8">
                        Upgrade Your <br />
                        <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Lifestyle</span> Today.
                    </h1>
                    <p className="text-xl text-gray-400 mb-10 leading-relaxed max-w-lg">
                        Discover the most premium products from top-rated vendors worldwide. Quality meets affordability at Jasee.buy.
                    </p>
                    <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
                        <Link to="/products" className="px-10 py-4 bg-primary text-white rounded-2xl font-bold shadow-2xl shadow-primary/30 hover:scale-105 active:scale-95 transition-all flex items-center justify-center">
                            Shop Now
                            <ArrowRight className="ml-2 w-5 h-5" />
                        </Link>
                        <Link to="/new-arrivals" className="px-10 py-4 border border-white/10 hover:bg-white/5 text-white rounded-2xl font-bold transition-all backdrop-blur-sm flex items-center justify-center">
                            View Offers
                        </Link>
                    </div>
                </div>
            </div>

            {/* Floating Image Mockup */}
            <div className="hidden lg:block absolute right-10 top-1/2 -translate-y-1/2 w-[500px]">
                <div className="relative group">
                    <div className="absolute inset-0 bg-primary/20 rounded-[40px] blur-3xl group-hover:bg-primary/30 transition-all duration-500"></div>
                    <img
                        src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800"
                        alt="Hero Product"
                        className="relative rounded-[40px] shadow-2xl transform hover:rotate-2 transition-transform duration-500"
                    />
                    <div className="absolute -bottom-10 -left-10 bg-white p-6 rounded-3xl shadow-2xl animate-bounce-subtle">
                        <div className="flex items-center space-x-4">
                            <div className="w-12 h-12 bg-accent rounded-2xl flex items-center justify-center">
                                <Zap className="text-white w-6 h-6" />
                            </div>
                            <div>
                                <p className="text-xs text-gray-400 font-bold uppercase">Flash Offer</p>
                                <h4 className="text-dark font-bold text-lg">60% DISCOUNT</h4>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
