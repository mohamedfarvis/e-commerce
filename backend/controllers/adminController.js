const Order = require('../models/Order');
const Product = require('../models/Product');
const User = require('../models/User');
const Vendor = require('../models/Vendor');
const WalletTransaction = require('../models/WalletTransaction');
const Banner = require('../models/Banner');
const Withdrawal = require('../models/Withdrawal');
const { createNotification } = require('./notificationController');

// @desc    Get admin dashboard stats
// @route   GET /api/admin/stats
// @access  Private/Admin
const getAdminStats = async (req, res) => {
    try {
        const totalRevenue = await Order.aggregate([
            { $match: { isPaid: true } },
            { $group: { _id: null, totalSales: { $sum: '$totalPrice' } } }
        ]);

        const pendingOrders = await Order.countDocuments({ status: 'pending' });
        const activeVendors = await Vendor.countDocuments({ status: 'approved' });
        const totalUsers = await User.countDocuments();
        const pendingWithdrawals = await Withdrawal.countDocuments({ status: 'pending' });

        res.json({
            totalRevenue: totalRevenue.length > 0 ? totalRevenue[0].totalSales : 0,
            pendingOrders,
            activeVendors,
            totalUsers,
            pendingWithdrawals
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get comprehensive admin analytics and reports
// @route   GET /api/admin/analytics
// @access  Private/Admin
const getAdminAnalytics = async (req, res) => {
    try {
        const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
        sevenDaysAgo.setHours(0, 0, 0, 0);

        // 1. Daily Revenue Aggregation (Last 7 Days)
        const dailyOrders = await Order.find({
            isPaid: true,
            createdAt: { $gte: sevenDaysAgo }
        }).sort({ createdAt: 1 });

        const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        const revenueMap = new Map();

        // Initialize last 7 days with 0
        for (let i = 6; i >= 0; i--) {
            const d = new Date();
            d.setDate(d.getDate() - i);
            revenueMap.set(days[d.getDay()], 0);
        }

        dailyOrders.forEach(order => {
            const dayName = days[new Date(order.createdAt).getDay()];
            if (revenueMap.has(dayName)) {
                revenueMap.set(dayName, revenueMap.get(dayName) + order.totalPrice);
            }
        });

        const dailyRevenue = Array.from(revenueMap, ([day, revenue]) => ({ day, revenue }));

        // 2. Sales By Category Distribution
        // We will fetch all orders and manually aggregate by querying products. This is safer for schema structure.
        const allPaidOrders = await Order.find({ isPaid: true }).populate({
            path: 'orderItems.product',
            populate: { path: 'category' }
        });

        const categorySalesMap = {};
        allPaidOrders.forEach(order => {
            order.orderItems.forEach(item => {
                if (item.product && item.product.category) {
                    const catName = item.product.category.name;
                    categorySalesMap[catName] = (categorySalesMap[catName] || 0) + (item.price * item.qty);
                }
            });
        });

        const salesByCategory = Object.keys(categorySalesMap).map(cat => ({
            name: cat,
            value: categorySalesMap[cat]
        })).sort((a, b) => b.value - a.value).slice(0, 5); // Top 5 categories

        // 3. Recent Activity Feeds
        const recentOrders = await Order.find()
            .sort({ createdAt: -1 })
            .limit(5)
            .populate('user', 'name avatar email');

        const recentUsers = await User.find()
            .sort({ createdAt: -1 })
            .limit(5)
            .select('name email avatar role createdAt');

        res.json({
            dailyRevenue,
            salesByCategory,
            recentOrders,
            recentUsers
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all products for admin
// @route   GET /api/admin/products
// @access  Private/Admin
const getAdminProducts = async (req, res) => {
    try {
        const products = await Product.find().populate('vendor', 'name email');
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update product status (approve/reject)
// @route   PUT /api/admin/products/:id/status
// @access  Private/Admin
const updateProductStatus = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (product) {
            product.status = req.body.status || product.status;
            const updatedProduct = await product.save();

            // Create notification for vendor
            await createNotification(
                product.vendor,
                `Product ${updatedProduct.status.charAt(0).toUpperCase() + updatedProduct.status.slice(1)}`,
                `Your product "${updatedProduct.name}" has been ${updatedProduct.status}.`,
                updatedProduct.status === 'approved' ? 'success' : 'system'
            );

            res.json(updatedProduct);
        } else {
            res.status(404).json({ message: 'Product not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all vendors for admin
// @route   GET /api/admin/vendors
// @access  Private/Admin
const getAdminVendors = async (req, res) => {
    try {
        const vendors = await Vendor.find().populate('user', 'name email phoneNumber');
        res.json(vendors);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const { notifyVendorStatus } = require('../utils/smsUtils');

// @desc    Update vendor status (approve/reject)
// @route   PUT /api/admin/vendors/:id/status
// @access  Private/Admin
const updateVendorStatus = async (req, res) => {
    try {
        const vendor = await Vendor.findById(req.params.id).populate('user');
        if (vendor) {
            const oldStatus = vendor.status;
            vendor.status = req.body.status || vendor.status;
            const updatedVendor = await vendor.save();

            // Send notification if status changed
            if (oldStatus !== updatedVendor.status) {
                await notifyVendorStatus(vendor.user, updatedVendor.status);

                await createNotification(
                    vendor.user._id,
                    `Account ${updatedVendor.status.charAt(0).toUpperCase() + updatedVendor.status.slice(1)}`,
                    `Your vendor account has been ${updatedVendor.status}. ${updatedVendor.status === 'approved' ? 'You can now start selling!' : 'Please contact support for more details.'}`,
                    updatedVendor.status === 'approved' ? 'success' : 'system'
                );
            }

            res.json(updatedVendor);
        } else {
            res.status(404).json({ message: 'Vendor not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all orders for admin
// @route   GET /api/admin/orders
// @access  Private/Admin
const getAdminOrders = async (req, res) => {
    try {
        const orders = await Order.find().populate('user', 'name email');
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all users for admin
// @route   GET /api/admin/users
// @access  Private/Admin
const getAdminUsers = async (req, res) => {
    try {
        const users = await User.find().select('-password');
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Send custom message to a vendor
// @route   POST /api/admin/vendors/:id/message
// @access  Private/Admin
const sendVendorMessage = async (req, res) => {
    try {
        const { message } = req.body;
        const vendor = await Vendor.findById(req.params.id);

        if (!vendor) {
            return res.status(404).json({ message: 'Vendor not found' });
        }
        if (!message) {
            return res.status(400).json({ message: 'Message content is required' });
        }

        // Send a notification to the vendor's user ID
        await createNotification(
            vendor.user,
            'Message from Admin',
            message,
            'system'
        );

        res.json({ message: 'Message sent to vendor successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all wallet transactions
// @route   GET /api/admin/transactions
// @access  Private/Admin
const getAdminTransactions = async (req, res) => {
    try {
        const transactions = await WalletTransaction.find().populate('user', 'name email').sort({ createdAt: -1 });
        // Also fetch paid orders and map them to transaction shape
        const paidOrders = await Order.find({ isPaid: true }).populate('user', 'name email').sort({ createdAt: -1 });

        const allTransactions = [
            ...transactions.map(t => ({ _id: t._id, user: t.user, amount: t.amount, type: t.type, description: t.description, status: t.status, date: t.createdAt })),
            ...paidOrders.map(o => ({ _id: o._id, user: o.user, amount: o.totalPrice, type: 'credit', description: `Order Payment #${o._id.toString().slice(-6)}`, status: 'completed', date: o.createdAt }))
        ].sort((a, b) => new Date(b.date) - new Date(a.date));

        res.json(allTransactions);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all CMS Banners
// @route   GET /api/admin/cms/banners
// @access  Private/Admin
const getAdminBanners = async (req, res) => {
    try {
        const banners = await Banner.find().sort({ createdAt: -1 });
        res.json(banners);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create a CMS Banner
// @route   POST /api/admin/cms/banners
// @access  Private/Admin
const createAdminBanner = async (req, res) => {
    try {
        const { title, image, link, offerText, position } = req.body;
        const banner = await Banner.create({ title, image, link, offerText, position });
        res.status(201).json(banner);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Delete a CMS Banner
// @route   DELETE /api/admin/cms/banners/:id
// @access  Private/Admin
const deleteAdminBanner = async (req, res) => {
    try {
        const banner = await Banner.findById(req.params.id);
        if (banner) {
            await banner.deleteOne();
            res.json({ message: 'Banner removed' });
        } else {
            res.status(404).json({ message: 'Banner not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all withdrawal requests for admin
// @route   GET /api/admin/withdrawals
// @access  Private/Admin
const getAdminWithdrawals = async (req, res) => {
    try {
        const withdrawals = await Withdrawal.find()
            .populate('vendor', 'name email storeName')
            .sort({ createdAt: -1 });
        res.json(withdrawals);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update withdrawal status
// @route   PUT /api/admin/withdrawals/:id/status
// @access  Private/Admin
const updateWithdrawalStatus = async (req, res) => {
    try {
        const withdrawal = await Withdrawal.findById(req.params.id);
        if (withdrawal) {
            const oldStatus = withdrawal.status;
            withdrawal.status = req.body.status || withdrawal.status;
            withdrawal.transactionId = req.body.transactionId || withdrawal.transactionId;
            withdrawal.notes = req.body.notes || withdrawal.notes;

            if (withdrawal.status === 'paid' && oldStatus !== 'paid') {
                withdrawal.processedAt = Date.now();
            }

            const updatedWithdrawal = await withdrawal.save();

            // Notify vendor
            await createNotification(
                withdrawal.vendor,
                'Withdrawal Status Update',
                `Your withdrawal request for Rs. ${withdrawal.amount} has been ${withdrawal.status}.`,
                withdrawal.status === 'paid' ? 'success' : 'system'
            );

            res.json(updatedWithdrawal);
        } else {
            res.status(404).json({ message: 'Withdrawal request not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getAdminStats,
    getAdminAnalytics,
    getAdminProducts,
    updateProductStatus,
    getAdminVendors,
    updateVendorStatus,
    getAdminOrders,
    getAdminUsers,
    sendVendorMessage,
    getAdminTransactions,
    getAdminBanners,
    createAdminBanner,
    deleteAdminBanner,
    getAdminWithdrawals,
    updateWithdrawalStatus
};
