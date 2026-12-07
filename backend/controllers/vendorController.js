const Product = require('../models/Product');
const Order = require('../models/Order');
const Vendor = require('../models/Vendor');
const Withdrawal = require('../models/Withdrawal');

// @desc    Get vendor dashboard stats
// @route   GET /api/vendor/stats
// @access  Private/Vendor
const getVendorStats = async (req, res) => {
    try {
        let vendor = await Vendor.findOne({ user: req.user._id });

        // Mock vendor if not found (for demo/bypass)
        if (!vendor && (req.user._id === '000000000000000000000202' || req.user._id === '000000000000000000000101')) {
            vendor = { storeName: req.user.name || 'Demo Store', rating: 5.0 };
        }

        if (!vendor) {
            return res.status(404).json({ message: 'Vendor profile not found' });
        }

        const productCount = await Product.countDocuments({ vendor: req.user._id });


        // Calculate revenue from orders containing vendor's items
        const orders = await Order.find({ 'orderItems.vendor': req.user._id, isPaid: true });
        let totalRevenue = 0;
        orders.forEach(order => {
            order.orderItems.forEach(item => {
                if (item.vendor.toString() === req.user._id.toString()) {
                    totalRevenue += item.price * item.qty;
                }
            });
        });

        const pendingOrders = await Order.countDocuments({
            'orderItems.vendor': req.user._id,
            status: 'pending'
        });

        // Calculate withdrawals
        const paidWithdrawals = await Withdrawal.find({ vendor: req.user._id, status: 'paid' });
        const totalWithdrawn = paidWithdrawals.reduce((acc, w) => acc + w.amount, 0);

        res.json({
            revenue: totalRevenue,
            availableBalance: totalRevenue - totalWithdrawn,
            totalWithdrawn,
            productCount,
            pendingOrders,
            rating: vendor.rating,
            storeName: vendor.storeName
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all products for a vendor
// @route   GET /api/vendor/products
// @access  Private/Vendor
const getVendorProducts = async (req, res) => {
    try {
        const products = await Product.find({ vendor: req.user._id }).populate('category', 'name');
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all orders for a vendor
// @route   GET /api/vendor/orders
// @access  Private/Vendor
const getVendorOrders = async (req, res) => {
    try {
        // Find orders that contain at least one item from this vendor
        const orders = await Order.find({ 'orderItems.vendor': req.user._id })
            .populate('user', 'name email')
            .sort({ createdAt: -1 });

        // For each order, we might want to only show the items relevant to this vendor
        const filteredOrders = orders.map(order => {
            const vendorItems = order.orderItems.filter(item => item.vendor.toString() === req.user._id.toString());
            const vendorTotal = vendorItems.reduce((acc, item) => acc + (item.price * item.qty), 0);
            return {
                ...order._doc,
                orderItems: vendorItems,
                vendorTotal
            };
        });

        res.json(filteredOrders);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Add a new product
// @route   POST /api/vendor/products
// @access  Private/Vendor
const addVendorProduct = async (req, res) => {
    try {
        const { name, description, price, category, countInStock, image } = req.body;

        const product = await Product.create({
            user: req.user._id,
            vendor: req.user._id,
            name,
            description,
            price,
            category,
            countInStock,
            image: image || 'https://via.placeholder.com/150',
            isApproved: true // Set to true for immediate visibility in this version
        });

        const { notifyAdmins } = require('./notificationController');
        notifyAdmins(
            'New Product Submission',
            `Vendor has submitted product "${product.name}" for review.`,
            'system'
        );

        res.status(201).json(product);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update a product
// @route   PUT /api/vendor/products/:id
// @access  Private/Vendor
const updateVendorProduct = async (req, res) => {
    try {
        const { name, description, price, category, countInStock, image } = req.body;
        const product = await Product.findById(req.params.id);

        if (product) {
            // Check if product belongs to this vendor
            if (product.vendor.toString() !== req.user._id.toString()) {
                return res.status(403).json({ message: 'Not authorized to update this product' });
            }

            product.name = name || product.name;
            product.description = description || product.description;
            product.price = price || product.price;
            product.category = category || product.category;
            product.countInStock = countInStock || product.countInStock;
            product.image = image || product.image;

            const updatedProduct = await product.save();
            res.json(updatedProduct);
        } else {
            res.status(404).json({ message: 'Product not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get vendor notifications
// @route   GET /api/vendor/notifications
// @access  Private/Vendor
const getVendorNotifications = async (req, res) => {
    try {
        const Notification = require('../models/Notification');
        const notifications = await Notification.find({ user: req.user._id })
            .sort({ createdAt: -1 })
            .limit(20);
        res.json(notifications);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update order status by vendor
// @route   PUT /api/vendor/orders/:id/deliver
// @access  Private/Vendor
const updateVendorOrderStatus = async (req, res) => {
    try {
        const order = await Order.findById(req.params.id);

        if (!order) {
            return res.status(404).json({ message: 'Order not found' });
        }

        // Verify that the order has at least one item from this vendor
        const hasVendorItem = order.orderItems.some(item => item.vendor.toString() === req.user._id.toString());
        if (!hasVendorItem) {
            return res.status(403).json({ message: 'Not authorized to update this order' });
        }

        order.status = req.body.status || 'delivered';

        if (order.status === 'delivered') {
            order.deliveredAt = Date.now();
        }

        const updatedOrder = await order.save();

        // Notify User about status update
        await createNotification(
            order.user,
            'Order Status Update',
            `Your Order #${order._id.toString().slice(-6)} status has been updated to "${order.status.toUpperCase()}".`,
            'order'
        );

        res.json(updatedOrder);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Request withdrawal
// @route   POST /api/vendor/withdraw
// @access  Private/Vendor
const requestWithdrawal = async (req, res) => {
    try {
        const { amount } = req.body;
        const vendor = await Vendor.findOne({ user: req.user._id });

        if (!vendor) {
            return res.status(404).json({ message: 'Vendor profile not found' });
        }

        // Check balance again
        const orders = await Order.find({ 'orderItems.vendor': req.user._id, isPaid: true });
        let totalRevenue = 0;
        orders.forEach(order => {
            order.orderItems.forEach(item => {
                if (item.vendor.toString() === req.user._id.toString()) {
                    totalRevenue += item.price * item.qty;
                }
            });
        });

        const paidWithdrawals = await Withdrawal.find({ vendor: req.user._id, status: 'paid' });
        const totalWithdrawn = paidWithdrawals.reduce((acc, w) => acc + w.amount, 0);
        const availableBalance = totalRevenue - totalWithdrawn;

        if (amount > availableBalance) {
            return res.status(400).json({ message: 'Insufficient balance' });
        }

        const withdrawal = await Withdrawal.create({
            vendor: req.user._id,
            amount,
            bankDetails: vendor.bankDetails
        });

        res.status(201).json(withdrawal);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get withdrawals history
// @route   GET /api/vendor/withdrawals
// @access  Private/Vendor
const getWithdrawals = async (req, res) => {
    try {
        const withdrawals = await Withdrawal.find({ vendor: req.user._id }).sort({ createdAt: -1 });
        res.json(withdrawals);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get vendor reports
// @route   GET /api/vendor/reports
// @access  Private/Vendor
const getVendorReports = async (req, res) => {
    try {
        // Detailed sales breakdown by month (simplified for now)
        const orders = await Order.find({ 'orderItems.vendor': req.user._id, isPaid: true });

        const report = {};
        orders.forEach(order => {
            const date = new Date(order.paidAt || order.createdAt);
            const key = `${date.getFullYear()}-${date.getMonth() + 1}`;

            if (!report[key]) {
                report[key] = { month: key, revenue: 0, orders: 0 };
            }

            order.orderItems.forEach(item => {
                if (item.vendor.toString() === req.user._id.toString()) {
                    report[key].revenue += item.price * item.qty;
                }
            });
            report[key].orders += 1;
        });

        res.json(Object.values(report));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update vendor profile
// @route   PUT /api/vendor/profile
// @access  Private/Vendor
const updateVendorProfile = async (req, res) => {
    try {
        const vendor = await Vendor.findOne({ user: req.user._id });

        if (vendor) {
            vendor.storeName = req.body.storeName || vendor.storeName;
            vendor.storeDescription = req.body.storeDescription || vendor.storeDescription;
            vendor.storeLogo = req.body.storeLogo || vendor.storeLogo;
            vendor.storeBanner = req.body.storeBanner || vendor.storeBanner;

            if (req.body.bankDetails) {
                vendor.bankDetails = {
                    ...vendor.bankDetails,
                    ...req.body.bankDetails
                };
            }

            const updatedVendor = await vendor.save();
            res.json(updatedVendor);
        } else {
            res.status(404).json({ message: 'Vendor profile not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getVendorStats,
    getVendorProducts,
    getVendorOrders,
    addVendorProduct,
    updateVendorProduct,
    getVendorNotifications,
    updateVendorOrderStatus,
    updateVendorProfile,
    requestWithdrawal,
    getWithdrawals,
    getVendorReports
};
