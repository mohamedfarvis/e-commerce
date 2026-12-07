import React from 'react';
import { Link } from 'react-router-dom';
import { Award, Heart, ShieldCheck } from 'lucide-react';

const AboutPage = () => {

    return (
        <div className="bg-white">
            {/* Hero Section */}
            <section className="relative py-24 bg-dark overflow-hidden">
                <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/10 skew-x-12"></div>
                <div className="container mx-auto px-4 relative z-10 text-center">
                    <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-6">
                        The Story of <span className="text-primary italic">Jasee.buy</span>
                    </h1>
                    <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
                        Redefining the digital marketplace experience with premium quality,
                        unmatched trust, and a global multi-vendor ecosystem.
                    </p>
                </div>
            </section>

            {/* Vision & Mission */}
            <section className="py-24">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                        <div>
                            <img
                                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800"
                                alt="Our Team"
                                className="rounded-[40px] shadow-2xl transform -rotate-3 hover:rotate-0 transition-transform duration-700"
                            />
                        </div>
                        <div className="space-y-8">
                            <div className="inline-block px-4 py-1.5 bg-secondary/10 text-secondary rounded-full text-xs font-bold uppercase tracking-widest leading-none">
                                Our Vision
                            </div>
                            <h2 className="text-4xl font-display font-bold text-dark leading-tight">
                                Empowering Hundreds of <span className="text-secondary">Premium Vendors</span> Globally.
                            </h2>
                            <p className="text-gray-500 text-lg leading-relaxed">
                                At Jasee.buy, we believe in a curated marketplace where quality takes priority over quantity.
                                We provide a seamless platform for specialized vendors to reach discerning customers
                                who value excellence.
                            </p>
                            <div className="grid grid-cols-2 gap-8">
                                <div className="p-6 bg-gray-50 rounded-3xl border border-gray-100">
                                    <h4 className="text-3xl font-display font-bold text-primary mb-2">500+</h4>
                                    <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Global Vendors</p>
                                </div>
                                <div className="p-6 bg-gray-50 rounded-3xl border border-gray-100">
                                    <h4 className="text-3xl font-display font-bold text-secondary mb-2">12M+</h4>
                                    <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Happy Shoppers</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Value Pillars */}
            <section className="py-24 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-display font-bold text-dark mb-4">Our Core Values</h2>
                        <div className="h-1.5 w-24 bg-primary rounded-full mx-auto"></div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                        {[
                            { title: 'Quality First', desc: 'Every product and vendor is manually verified for high standards.', icon: 'award', color: 'bg-primary' },
                            { title: 'Customer Love', desc: 'Our support team is available 24/7 to ensure your satisfaction.', icon: 'heart', color: 'bg-red-500' },
                            { title: 'Secure Tech', desc: 'Enterprise-grade security for your payments and data.', icon: 'shield-check', color: 'bg-secondary' },
                        ].map((pillar, i) => (
                            <div key={i} className="bg-white p-10 rounded-[40px] shadow-sm hover:shadow-xl transition-all border border-gray-100 group">
                                <div className={`w-16 h-16 ${pillar.color} text-white rounded-2xl flex items-center justify-center mb-8 shadow-lg transform group-hover:scale-110 group-hover:rotate-6 transition-all`}>
                                    {pillar.icon === 'award' && <Award className="w-8 h-8" />}
                                    {pillar.icon === 'heart' && <Heart className="w-8 h-8" />}
                                    {pillar.icon === 'shield-check' && <ShieldCheck className="w-8 h-8" />}
                                </div>
                                <h3 className="text-2xl font-bold mb-4">{pillar.title}</h3>
                                <p className="text-gray-500 leading-relaxed font-medium">{pillar.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default AboutPage;
