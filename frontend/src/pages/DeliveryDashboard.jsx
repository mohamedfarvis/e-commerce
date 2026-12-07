import React, { useState } from 'react';

const DeliveryDashboard = () => {
    return (
        <div className="min-h-screen bg-[#F0F4FF] flex flex-col font-sans">
            {/* Delivery Navbar */}
            <nav className="bg-white border-b border-blue-100 px-6 py-4 flex justify-between items-center sticky top-0 z-50">
                <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center shadow-lg shadow-secondary/20">
                        <i data-lucide="truck" className="text-white w-5 h-5"></i>
                    </div>
                    <span className="text-xl font-display font-bold text-dark">Jasee<span className="text-secondary">Expedited</span></span>
                </div>
                <div className="flex items-center space-x-6">
                    <div className="flex items-center space-x-2 text-green-500 bg-green-50 px-3 py-1 rounded-full text-xs font-bold ring-1 ring-green-100">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-ping"></div>
                        <span>Online & Active</span>
                    </div>
                    <img src="https://ui-avatars.com/api/?name=Delivery+Boy&background=2962ff&color=fff" className="w-10 h-10 rounded-full border-2 border-white shadow-sm" alt="" />
                </div>
            </nav>

            <main className="container mx-auto px-4 py-8 flex-grow">
                {/* Stats Summary */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10">
                    {[
                        { label: 'Today Deliveries', value: '12', icon: 'package', color: 'bg-blue-500' },
                        { label: 'Total Earnings', value: '$240', icon: 'wallet', color: 'bg-green-500' },
                        { label: 'Avg Rating', value: '4.9', icon: 'star', color: 'bg-yellow-500' },
                        { label: 'Active Route', value: 'Colo-7', icon: 'map', color: 'bg-purple-500' },
                    ].map((stat, i) => (
                        <div key={i} className="bg-white p-6 rounded-3xl shadow-sm border border-blue-50">
                            <div className="flex items-center space-x-4 mb-4">
                                <div className={`w-10 h-10 ${stat.color} text-white rounded-xl flex items-center justify-center`}>
                                    <i data-lucide={stat.icon} className="w-5 h-5"></i>
                                </div>
                                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{stat.label}</span>
                            </div>
                            <h3 className="text-2xl font-display font-bold text-dark">{stat.label === 'Total Earnings' ? `Rs. ${stat.value.replace('$', '')}` : stat.value}</h3>
                        </div>
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                    {/* Current Tasks */}
                    <div className="space-y-6">
                        <div className="flex justify-between items-center">
                            <h2 className="text-xl font-bold text-dark flex items-center">
                                <i data-lucide="navigation" className="mr-2 text-secondary w-5 h-5"></i>
                                Active Deliveries
                            </h2>
                            <span className="text-xs font-bold text-secondary">2 Tasks Remaining</span>
                        </div>

                        {[
                            { id: '#62819', customer: 'John Miller', address: '124, Rosewood Ave, Colombo 03', total: 'Rs. 8500.00', otp: true },
                            { id: '#62820', customer: 'Alice Wong', address: 'Park Street Mews, Flat 4B', total: 'Rs. 21000.00', otp: false },
                        ].map((task, i) => (
                            <div key={i} className="bg-white rounded-[32px] p-8 shadow-sm border border-blue-50 hover:shadow-xl transition-all group">
                                <div className="flex justify-between items-start mb-6">
                                    <div className="flex items-center space-x-4">
                                        <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center">
                                            <i data-lucide="package" className="text-dark w-6 h-6"></i>
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-dark">{task.id}</h4>
                                            <p className="text-xs text-gray-400 font-medium">Out for Delivery</p>
                                        </div>
                                    </div>
                                    {task.otp && (
                                        <div className="bg-red-50 text-red-500 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest flex items-center">
                                            <i data-lucide="shield-alert" className="w-3 h-3 mr-1.5"></i>
                                            OTP Required
                                        </div>
                                    )}
                                </div>

                                <div className="flex items-start space-x-3 mb-8">
                                    <i data-lucide="map-pin" className="text-gray-300 w-5 h-5 flex-shrink-0 mt-1"></i>
                                    <p className="text-sm text-gray-600 font-medium">{task.address}</p>
                                </div>

                                <div className="flex items-center justify-between pt-6 border-t border-gray-50">
                                    <div className="flex items-center space-x-3">
                                        <img src={`https://ui-avatars.com/api/?name=${task.customer}&background=random`} alt="" className="w-8 h-8 rounded-full" />
                                        <span className="text-sm font-bold text-dark">{task.customer}</span>
                                    </div>
                                    <button className="px-6 py-3 bg-secondary text-white rounded-2xl text-xs font-bold shadow-lg shadow-secondary/20 hover:scale-105 transition-all">
                                        View Map
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Performance / Map Mockup */}
                    <div className="bg-white rounded-[40px] shadow-sm border border-blue-50 p-1 relative overflow-hidden h-[600px]">
                        <div className="absolute inset-0 bg-blue-100 flex flex-col items-center justify-center text-blue-300">
                            <i data-lucide="map" className="w-24 h-24 mb-4 opacity-20"></i>
                            <p className="font-bold uppercase tracking-widest text-sm italic">Live Tracking Active</p>
                            <div className="mt-8 flex items-center space-x-4">
                                <div className="w-10 h-10 bg-white rounded-2xl shadow-xl flex items-center justify-center text-secondary animate-bounce">
                                    <i data-lucide="truck" className="w-5 h-5"></i>
                                </div>
                                <div className="h-0.5 w-16 bg-blue-200"></div>
                                <div className="w-10 h-10 bg-white rounded-2xl shadow-xl flex items-center justify-center text-gray-300">
                                    <i data-lucide="home" className="w-5 h-5"></i>
                                </div>
                            </div>
                        </div>

                        {/* Floating Status Card */}
                        <div className="absolute bottom-10 left-10 right-10 bg-white/80 backdrop-blur-xl border border-white/40 p-10 rounded-[40px] shadow-2xl">
                            <div className="flex justify-between items-center">
                                <div>
                                    <h4 className="font-display font-bold text-2xl text-dark">0.8 km Left</h4>
                                    <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mt-1">Approaching Destination</p>
                                </div>
                                <button className="w-16 h-16 bg-green-500 rounded-3xl flex items-center justify-center text-white shadow-xl shadow-green-200 hover:rotate-12 transition-transform">
                                    <i data-lucide="phone-call" className="w-8 h-8"></i>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default DeliveryDashboard;
