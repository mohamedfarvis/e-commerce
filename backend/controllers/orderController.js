const Order = require('../models/Order');
const User = require('../models/User');
const Product = require('../models/Product');
const { createNotification, notifyAdmins } = require('./notificationController');

// @desc    Create new order
// @route   POST /api/orders
// @access  Private
const addOrderItems = async (req, res) => {
    try {
        const {
            orderItems,
            shippingAddress,
            paymentMethod,
            itemsPrice,
            taxPrice,
            shippingPrice,
            totalPrice,
        } = req.body;

        if (orderItems && orderItems.length === 0) {
            res.status(400).json({ message: 'No order items' });
            return;
        }

        const order = new Order({
            orderItems,
            user: req.user._id,
            shippingAddress: shippingAddress || { street: 'Main St', city: 'Colombo', state: 'WP', zipCode: '00100', country: 'Sri Lanka' },
            paymentMethod,
            itemsPrice,
            taxPrice,
            shippingPrice,
            totalPrice,
            isPaid: req.body.isPaid || false,
            paidAt: req.body.isPaid ? Date.now() : undefined,
            status: req.body.isPaid ? 'confirmed' : 'pending'
        });

        // If Wallet payment, deduct from user wallet
        if (paymentMethod === 'Wallet') {
            const user = await User.findById(req.user._id);
            if (user && user.walletBalance >= totalPrice) {
                user.walletBalance -= totalPrice;
                await user.save();
                order.isPaid = true;
                order.paidAt = Date.now();
                order.paymentResult = {
                    id: 'WALLET_' + Date.now(),
                    status: 'COMPLETED',
                    update_time: new Date().toISOString(),
                    email_address: user.email
                };
            } else {
                return res.status(400).json({ message: 'Insufficient wallet balance' });
            }
        }

        const createdOrder = await order.save();

        // Update product stock and collect vendors to notify
        const vendorsToNotify = new Set();
        for (const item of orderItems) {
            const product = await Product.findById(item.product);
            if (product) {
                product.countInStock = Math.max(0, product.countInStock - item.qty);
                await product.save();
                if (product.vendor) {
                    vendorsToNotify.add(product.vendor.toString());
                }
            }
        }

        // Notify each vendor about the new order
        for (const vendorId of vendorsToNotify) {
            await createNotification(
                vendorId,
                'New Order Received!',
                `Great news! A customer just placed Order #${createdOrder._id.toString().slice(-6)} containing your products.`,
                'order'
            );
        }

        // Notify Admins about the new order
        notifyAdmins(
            'New Order Placed',
            `Order #${createdOrder._id.toString().slice(-6)} has been placed for Rs. ${createdOrder.totalPrice}.`,
            'system'
        );

        // Notify User about the new order
        await createNotification(
            req.user._id,
            'Order Placed Successfully!',
            `Your Order #${createdOrder._id.toString().slice(-6)} has been confirmed and is being processed.`,
            'order'
        );

        res.status(201).json(createdOrder);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get order by ID
// @route   GET /api/orders/:id
// @access  Private
const getOrderById = async (req, res) => {
    try {
        const order = await Order.findById(req.params.id).populate('user', 'name email');
        if (order) {
            res.json(order);
        } else {
            res.status(404).json({ message: 'Order not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get logged in user orders
// @route   GET /api/orders/myorders
// @access  Private
const getMyOrders = async (req, res) => {
    try {
        const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    addOrderItems,
    getOrderById,
    getMyOrders
};
