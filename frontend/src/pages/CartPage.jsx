import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import {
    ShoppingBag,
    Trash2,
    Wallet,
    CreditCard,
    ShieldCheck,
    Truck,
    Undo2,
    Gift,
    X,
    Lock
} from 'lucide-react';

const CartPage = () => {
    const { userInfo } = useAuth();
    const navigate = useNavigate();
    
    const [cartItems, setCartItems] = useState(() => {
        return JSON.parse(localStorage.getItem('cartItems') || '[]');
    });
    const [savedItems, setSavedItems] = useState(() => {
        return JSON.parse(localStorage.getItem('savedItems') || '[]');
    });

    const [showPaymentModal, setShowPaymentModal] = useState(false);
    const [isProcessingPayment, setIsProcessingPayment] = useState(false);
    const [cardDetails, setCardDetails] = useState({ number: '', expiry: '', cvc: '', name: '' });

    // Update localStorage whenever cartItems changes
    useEffect(() => {
        localStorage.setItem('cartItems', JSON.stringify(cartItems));
    }, [cartItems]);

    // Update localStorage whenever savedItems changes
    useEffect(() => {
        localStorage.setItem('savedItems', JSON.stringify(savedItems));
    }, [savedItems]);

    const subtotal = cartItems.reduce((acc, item) => {
        const price = Number(item.price) || 0;
        const qty = Number(item.qty) || 0;
        return acc + price * qty;
    }, 0);
    const shipping = cartItems.length > 0 ? 15 : 0;
    const tax = subtotal * 0.05;
    const total = subtotal + shipping + tax;

    const removeFromCart = (id) => {
        setCartItems(cartItems.filter(item => item._id !== id));
    };

    const updateQty = (id, newQty, countInStock) => {
        if (countInStock && newQty > countInStock) {
            alert(`Only ${countInStock} items available in stock`);
            return;
        }
        setCartItems(cartItems.map(item => item._id === id ? { ...item, qty: Math.max(1, newQty) } : item));
    };

    const handleAction = (actionName, callback) => {
        if (!userInfo && (actionName === 'Checkout' || actionName === 'Wallet')) {
            navigate('/login');
        } else {
            callback();
        }
    };

    const saveForLater = (item) => {
        setCartItems(cartItems.filter(i => i._id !== item._id));
        setSavedItems([...savedItems, item]);
    };

    const moveToCart = (item) => {
        setSavedItems(savedItems.filter(i => i._id !== item._id));
        const existItem = cartItems.find(x => x._id === item._id);
        if (existItem) {
            existItem.qty += 1;
            setCartItems([...cartItems]);
        } else {
            setCartItems([...cartItems, { ...item, qty: 1 }]);
        }
    };

    const placeOrder = async (paymentMethod, isPaid = false) => {
        try {
            const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
            const orderData = {
                orderItems: cartItems.map(item => ({
                    name: item.name,
                    qty: item.qty,
                    image: item.images?.[0] || item.image || 'https://via.placeholder.com/150',
                    price: item.price,
                    product: item._id,
                    vendor: item.vendor?._id || item.vendor || '000000000000000000000000'
                })),
                shippingAddress: { street: 'Main St', city: 'Colombo', state: 'WP', zipCode: '00100', country: 'LK' },
                paymentMethod,
                isPaid,
                itemsPrice: subtotal,
                taxPrice: tax,
                shippingPrice: shipping,
                totalPrice: total
            };
            const { data } = await axios.post('http://localhost:5000/api/orders', orderData, config);
            alert(`Order Placed Successfully! Order ID: ${data._id}`);
            
            // clear cart
            setCartItems([]);
            localStorage.setItem('cartItems', JSON.stringify([]));
            
            // trigger navbar update
            window.dispatchEvent(new Event('storage'));
            navigate('/');
        } catch (error) {
            alert(error.response?.data?.message || 'Error placing order');
        }
    };

    const handleSimulatedPayment = async (e) => {
        e.preventDefault();
        if (!cardDetails.number || !cardDetails.expiry || !cardDetails.cvc || !cardDetails.name) {
            alert("Please fill in all card details for the simulation.");
            return;
        }
        setIsProcessingPayment(true);
        // Simulate a network delay for payment gateway
        await new Promise(resolve => setTimeout(resolve, 1500));
        await placeOrder('Credit Card', true);
        setIsProcessingPayment(false);
        setShowPaymentModal(false);
    };

    return (
        <div className="bg-gray-50 min-h-screen pb-20">
            <div className="container mx-auto px-4 py-12">
                <div className="flex items-center space-x-4 mb-12">
                    <h1 className="text-5xl font-display font-bold text-dark">Your Shopping <span className="text-primary">Bag</span></h1>
                    <span className="px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-bold border border-primary/20">
                        {cartItems.length} Items
                    </span>
                </div>

                {cartItems.length === 0 ? (
                    <div className="bg-white rounded-[40px] p-20 text-center shadow-xl border border-gray-100">
                        <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-8">
                            <ShoppingBag className="w-12 h-12 text-gray-300" />
                        </div>
                        <h2 className="text-3xl font-display font-bold mb-4">Your bag is empty</h2>
                        <p className="text-gray-400 mb-10 max-w-sm mx-auto font-medium">Looks like you haven't added anything to your bag yet. Let's find something amazing for you!</p>
                        <Link to="/" className="px-10 py-4 bg-primary text-white rounded-2xl font-bold shadow-xl shadow-primary/20 hover:scale-105 transition-all">Start Shopping</Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                        {/* Items List */}
                        <div className="lg:col-span-2 space-y-6">
                            {cartItems.map(item => (
                                <div key={item._id} className="bg-white rounded-3xl p-6 flex items-center shadow-sm border border-gray-100 hover:shadow-lg transition-all">
                                    <div className="w-32 h-32 rounded-2xl overflow-hidden bg-gray-50 flex-shrink-0">
                                        <img src={item.images?.[0] || item.image} alt={item.name} className="w-full h-full object-cover" />
                                    </div>
                                    <div className="ml-8 flex-grow">
                                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">{item.brand}</p>
                                        <h3 className="text-xl font-bold text-dark mb-4">{item.name}</h3>
                                        <div className="flex items-center justify-between">
                                            <div className="bg-gray-100 rounded-xl p-1.5 flex items-center space-x-4">
                                                <button onClick={() => updateQty(item._id, item.qty - 1, item.countInStock)} className="w-8 h-8 bg-white rounded-lg shadow-sm flex items-center justify-center font-bold text-dark">-</button>
                                                <span className="font-bold text-sm w-4 text-center">{item.qty}</span>
                                                <button onClick={() => updateQty(item._id, item.qty + 1, item.countInStock)} className="w-8 h-8 bg-white rounded-lg shadow-sm flex items-center justify-center font-bold text-dark">+</button>
                                            </div>
                                            <span className="text-xl font-bold text-dark">Rs. {item.price * item.qty}</span>
                                        </div>
                                        <p className="mt-3 text-[10px] font-bold text-secondary uppercase tracking-widest flex items-center">
                                            <Truck className="w-3 h-3 mr-2" />
                                            Est. Delivery: 3-5 Business Days
                                        </p>
                                    </div>
                                    <div className="ml-8 text-right space-y-2">
                                        <button
                                            onClick={() => saveForLater(item)}
                                            className="block text-xs font-bold text-primary hover:underline uppercase tracking-widest"
                                        >
                                            Save for Later
                                        </button>
                                        <button onClick={() => removeFromCart(item._id)} className="text-gray-300 hover:text-red-500 transition-colors">
                                            <Trash2 className="w-6 h-6" />
                                        </button>
                                    </div>
                                </div>
                            ))}

                            {savedItems.length > 0 && (
                                <div className="mt-16 pt-12 border-t border-gray-100">
                                    <h3 className="text-2xl font-display font-bold text-dark mb-8">Saved for <span className="text-primary">Later</span></h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        {savedItems.map(item => (
                                            <div key={item._id} className="bg-white rounded-3xl p-6 flex items-center shadow-sm border border-gray-100 opacity-70 hover:opacity-100 transition-opacity">
                                                <div className="w-20 h-20 rounded-xl overflow-hidden grayscale">
                                                    <img src={item.images?.[0] || item.image} alt="" className="w-full h-full object-cover" />
                                                </div>
                                                <div className="ml-6 flex-grow">
                                                    <h4 className="font-bold text-dark text-sm truncate">{item.name}</h4>
                                                    <button
                                                        onClick={() => moveToCart(item)}
                                                        className="text-xs font-bold text-primary hover:underline mt-1"
                                                    >
                                                        Move to Bag
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Summary */}
                        <div className="space-y-6">
                            <div className="bg-white rounded-[40px] p-10 shadow-xl border border-gray-100">
                                <h3 className="text-2xl font-display font-bold mb-8">Order Summary</h3>
                                <div className="space-y-4 mb-8">
                                    <div className="flex justify-between text-gray-500 font-medium">
                                        <span>Subtotal</span>
                                        <span className="text-dark font-bold">Rs. {subtotal}</span>
                                    </div>
                                    <div className="flex justify-between text-gray-500 font-medium">
                                        <span>Shipping</span>
                                        <span className="text-dark font-bold">Rs. {shipping}</span>
                                    </div>
                                    <div className="flex justify-between text-gray-500 font-medium">
                                        <span>Estimated Tax</span>
                                        <span className="text-dark font-bold">Rs. {tax.toFixed(2)}</span>
                                    </div>
                                    <div className="border-t border-gray-100 pt-4 mt-4">
                                        <div className="flex justify-between items-center">
                                            <span className="text-lg font-bold">Total Amount</span>
                                            <span className="text-3xl font-display font-bold text-primary">Rs. {total.toFixed(2)}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="mb-8">
                                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Promo Code</label>
                                    <div className="flex space-x-2">
                                        <input type="text" placeholder="GIFT20" className="flex-grow bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors font-bold uppercase" />
                                        <button
                                            onClick={() => handleAction('Coupon', () => alert('Coupon Applied!'))}
                                            className="px-6 py-3 bg-dark text-white rounded-xl font-bold hover:bg-black transition-colors"
                                        >
                                            Apply
                                        </button>
                                    </div>
                                </div>

                                <div className="mb-8 p-6 bg-secondary/5 rounded-3xl border border-secondary/10">
                                    <div className="flex items-center justify-between mt-auto mb-4 bg-white/50 p-4 rounded-2xl border border-secondary/10">
                                        <div className="flex items-center space-x-3 text-secondary">
                                            <Wallet className="w-5 h-5" />
                                            <span className="font-bold text-sm">Wallet Balance</span>
                                        </div>
                                        <span className="font-bold text-dark">{userInfo ? `Rs. ${userInfo.walletBalance || 0}` : 'Rs. 0'}</span>
                                    </div>
                                    <button
                                        onClick={() => handleAction('Wallet', () => placeOrder('Wallet'))}
                                        className="w-full py-3 border-2 border-secondary text-secondary rounded-xl font-bold text-sm hover:bg-secondary hover:text-white transition-all disabled:opacity-50"
                                        disabled={!userInfo}
                                >
                                        Pay with Wallet
                                    </button>
                                </div>

                                <button
                                    onClick={() => handleAction('Checkout', () => setShowPaymentModal(true))}
                                    className="w-full py-5 bg-primary text-white rounded-2xl font-bold text-lg shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center"
                                    disabled={cartItems.length === 0}
                                >
                                    Proceed to Checkout
                                    <CreditCard className="ml-3 w-6 h-6" />
                                </button>

                                <div className="mt-8 flex items-center justify-center space-x-6 opacity-30">
                                    <ShieldCheck className="w-8 h-8" />
                                    <Truck className="w-8 h-8" />
                                    <Undo2 className="w-8 h-8" />
                                </div>
                            </div>

                            <div className="bg-primary/5 rounded-3xl p-6 border border-primary/10">
                                <div className="flex items-center space-x-4">
                                    <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
                                        <Gift className="text-white w-6 h-6" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-primary">Free Gift Offer!</h4>
                                        <p className="text-xs text-primary/60 font-medium">Add $50 more for a free mystery gift.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Payment Simulation Modal */}
            {showPaymentModal && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-dark/60 backdrop-blur-sm" onClick={() => !isProcessingPayment && setShowPaymentModal(false)}></div>
                    <div className="bg-white rounded-[40px] shadow-2xl w-full max-w-md p-8 relative z-10 animate-in fade-in zoom-in-95 duration-300">
                        <button 
                            onClick={() => setShowPaymentModal(false)}
                            disabled={isProcessingPayment}
                            className="absolute top-6 right-6 p-2 bg-gray-50 text-gray-500 rounded-full hover:bg-red-50 hover:text-red-500 transition-colors"
                        >
                            <X className="w-5 h-5" />
                        </button>

                        <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
                            <CreditCard className="w-8 h-8 text-primary" />
                        </div>

                        <h3 className="text-2xl font-display font-bold text-dark mb-2">Simulate Payment</h3>
                        <p className="text-sm font-medium text-gray-400 mb-8">Enter dummy credit card details to simulate a successful payment gateway transaction.</p>

                        <form onSubmit={handleSimulatedPayment} className="space-y-4 text-left">
                            <div>
                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Card Number</label>
                                <input 
                                    type="text" 
                                    placeholder="4111 1111 1111 1111" 
                                    className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-5 py-3.5 focus:bg-white focus:border-primary/50 focus:ring-4 focus:ring-primary/10 transition-all font-medium text-dark"
                                    value={cardDetails.number}
                                    onChange={(e) => setCardDetails({...cardDetails, number: e.target.value})}
                                    disabled={isProcessingPayment}
                                    required
                                />
                            </div>
                            
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Expiry</label>
                                    <input 
                                        type="text" 
                                        placeholder="MM/YY" 
                                        className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-5 py-3.5 focus:bg-white focus:border-primary/50 focus:ring-4 focus:ring-primary/10 transition-all font-medium text-dark"
                                        value={cardDetails.expiry}
                                        onChange={(e) => setCardDetails({...cardDetails, expiry: e.target.value})}
                                        disabled={isProcessingPayment}
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">CVC</label>
                                    <input 
                                        type="text" 
                                        placeholder="123" 
                                        className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-5 py-3.5 focus:bg-white focus:border-primary/50 focus:ring-4 focus:ring-primary/10 transition-all font-medium text-dark"
                                        value={cardDetails.cvc}
                                        onChange={(e) => setCardDetails({...cardDetails, cvc: e.target.value})}
                                        disabled={isProcessingPayment}
                                        required
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Cardholder Name</label>
                                <input 
                                    type="text" 
                                    placeholder="John Doe" 
                                    className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-5 py-3.5 focus:bg-white focus:border-primary/50 focus:ring-4 focus:ring-primary/10 transition-all font-medium text-dark"
                                    value={cardDetails.name}
                                    onChange={(e) => setCardDetails({...cardDetails, name: e.target.value})}
                                    disabled={isProcessingPayment}
                                    required
                                />
                            </div>

                            <button 
                                type="submit" 
                                disabled={isProcessingPayment}
                                className="w-full mt-6 py-4 bg-primary text-white rounded-2xl font-bold flex items-center justify-center space-x-2 shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-70 disabled:hover:scale-100"
                            >
                                {isProcessingPayment ? (
                                    <>
                                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                        <span>Processing Payment...</span>
                                    </>
                                ) : (
                                    <>
                                        <Lock className="w-5 h-5" />
                                        <span>Pay Rs. {total.toFixed(2)}</span>
                                    </>
                                )}
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CartPage;
