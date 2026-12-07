import React from 'react';
import { Link } from 'react-router-dom';
import {
    Mail,
    Phone,
    MapPin,
    Facebook,
    Twitter,
    Instagram,
    Linkedin,
    Send,
    Map
} from 'lucide-react';

const ContactPage = () => {
    const SocialIcon = ({ name }) => {
        switch (name) {
            case 'facebook': return <Facebook className="w-6 h-6" />;
            case 'twitter': return <Twitter className="w-6 h-6" />;
            case 'instagram': return <Instagram className="w-6 h-6" />;
            case 'linkedin': return <Linkedin className="w-6 h-6" />;
            default: return null;
        }
    };

    return (
        <div className="bg-gray-50 min-h-screen">
            <div className="container mx-auto px-4 py-24">
                <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                        {/* Info Side */}
                        <div className="space-y-12">
                            <div>
                                <h1 className="text-5xl font-display font-bold text-dark mb-6">Let's <span className="text-primary">Connect.</span></h1>
                                <p className="text-lg text-gray-500 leading-relaxed">
                                    Have a question or feedback? We'd love to hear from you.
                                    Our team usually responds within 24 hours.
                                </p>
                            </div>

                            <div className="space-y-8">
                                <div className="flex items-center space-x-6 group">
                                    <div className="w-16 h-16 bg-white rounded-3xl shadow-sm border border-gray-100 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all transform group-hover:scale-110">
                                        <Mail className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Email Us At</p>
                                        <h4 className="text-xl font-bold text-dark">hello@jasee.buy</h4>
                                    </div>
                                </div>
                                <div className="flex items-center space-x-6 group">
                                    <div className="w-16 h-16 bg-white rounded-3xl shadow-sm border border-gray-100 flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-white transition-all transform group-hover:scale-110">
                                        <Phone className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Call Center</p>
                                        <h4 className="text-xl font-bold text-dark">+94 11 234 5678</h4>
                                    </div>
                                </div>
                                <div className="flex items-center space-x-6 group">
                                    <div className="w-16 h-16 bg-white rounded-3xl shadow-sm border border-gray-100 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-all transform group-hover:scale-110">
                                        <MapPin className="text-accent w-6 h-6 group-hover:text-white transition-colors" />
                                    </div>
                                    <div>
                                        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Our Headquarters</p>
                                        <h4 className="text-xl font-bold text-dark">78, Galle Road, Colombo 03, Sri Lanka</h4>
                                    </div>
                                </div>
                            </div>

                            {/* Socials */}
                            <div className="pt-8">
                                <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-6">Social Networks</p>
                                <div className="flex space-x-4">
                                    {['facebook', 'twitter', 'instagram', 'linkedin'].map(social => (
                                        <a key={social} href="#" className="w-14 h-14 bg-white rounded-2xl border border-gray-100 flex items-center justify-center text-gray-400 hover:text-primary hover:border-primary transition-all shadow-sm">
                                            <SocialIcon name={social} />
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Form Side */}
                        <div className="bg-white rounded-[40px] p-10 md:p-12 shadow-2xl border border-gray-100 relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl"></div>
                            <h3 className="text-2xl font-display font-bold text-dark mb-8 relative z-10">Send us a Message</h3>
                            <form className="space-y-6 relative z-10">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest ml-1 mb-2">Your Name</label>
                                        <input type="text" className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:border-primary focus:bg-white transition-all font-medium" placeholder="Ex: John Doe" />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest ml-1 mb-2">Subject</label>
                                        <select className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:border-primary focus:bg-white transition-all font-medium appearance-none">
                                            <option>General Inquiry</option>
                                            <option>Order Support</option>
                                            <option>Vendor Partnership</option>
                                            <option>Other</option>
                                        </select>
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest ml-1 mb-2">Email Address</label>
                                    <input type="email" className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:border-primary focus:bg-white transition-all font-medium" placeholder="Ex: john@example.com" />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest ml-1 mb-2">Message Details</label>
                                    <textarea rows="5" className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:border-primary focus:bg-white transition-all font-medium" placeholder="How can we help you?"></textarea>
                                </div>
                                <button className="w-full py-5 bg-dark text-white rounded-2xl font-bold text-lg shadow-xl shadow-dark/20 hover:bg-black transition-all flex items-center justify-center group">
                                    Send Message
                                    <Send className="ml-3 w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>

            {/* Map Mockup */}
            <div className="h-[400px] w-full bg-blue-50 border-t border-gray-100 flex items-center justify-center overflow-hidden grayscale hover:grayscale-0 transition-all duration-1000">
                <div className="flex flex-col items-center text-blue-200">
                    <Map className="w-24 h-24 mb-4 opacity-30" />
                    <p className="font-bold uppercase tracking-widest text-sm italic">Interactive World Map Mockup</p>
                </div>
            </div>
        </div>
    );
};

export default ContactPage;
