import React from 'react';

const OrdersPage = () => {
    const orders = [
        { id: '#ORD-7721', date: 'Feb 24, 2024', status: 'Delivered', amount: 350, items: 3 },
        { id: '#ORD-8812', date: 'Feb 20, 2024', status: 'Processing', amount: 120, items: 1 },
        { id: '#ORD-9905', date: 'Feb 15, 2024', status: 'Shipped', amount: 450, items: 2 },
    ];

    return (
        <div className="container mx-auto px-4 py-24">
            <h1 className="text-5xl font-display font-bold text-dark mb-12">My <span className="text-primary">Orders</span></h1>

            <div className="space-y-6">
                {orders.map(order => (
                    <div key={order.id} className="bg-white rounded-[32px] p-8 shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between items-center hover:shadow-xl transition-all group">
                        <div className="flex items-center space-x-8 mb-6 md:mb-0">
                            <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-400 group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                                <i data-lucide="package" className="w-8 h-8"></i>
                            </div>
                            <div>
                                <h4 className="text-xl font-bold text-dark">{order.id}</h4>
                                <p className="text-sm font-bold text-gray-400">{order.date}</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-3 gap-12 text-center md:text-left">
                            <div>
                                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Status</p>
                                <span className={`px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${order.status === 'Delivered' ? 'bg-green-100 text-green-600' :
                                    order.status === 'Processing' ? 'bg-blue-100 text-blue-600' : 'bg-orange-100 text-orange-600'
                                    }`}>
                                    {order.status}
                                </span>
                            </div>
                            <div>
                                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Items</p>
                                <p className="font-bold text-dark">{order.items} Items</p>
                            </div>
                            <div>
                                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Total</p>
                                <p className="font-bold text-primary">Rs. {order.amount}</p>
                            </div>
                        </div>

                        <button className="mt-8 md:mt-0 px-8 py-3 bg-dark text-white rounded-2xl font-bold shadow-lg shadow-dark/10 hover:scale-105 transition-all">
                            View Details
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default OrdersPage;
