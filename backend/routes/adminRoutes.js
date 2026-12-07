const express = require('express');
const router = express.Router();
const {
    getAdminStats,
    getAdminProducts,
    updateProductStatus,
    getAdminVendors,
    updateVendorStatus,
    getAdminOrders,
    getAdminUsers,
    getAdminAnalytics,
    sendVendorMessage,
    getAdminTransactions,
    getAdminBanners,
    createAdminBanner,
    deleteAdminBanner,
    getAdminWithdrawals,
    updateWithdrawalStatus
} = require('../controllers/adminController');
const { protect, admin } = require('../middleware/authMiddleware');

router.use(protect);
router.use(admin);

router.get('/stats', getAdminStats);
router.get('/products', getAdminProducts);
router.put('/products/:id/status', updateProductStatus);
router.get('/vendors', getAdminVendors);
router.get('/analytics', getAdminAnalytics);
router.put('/vendors/:id/status', updateVendorStatus);
router.post('/vendors/:id/message', sendVendorMessage);
router.get('/orders', getAdminOrders);
router.get('/users', getAdminUsers);
router.get('/transactions', getAdminTransactions);

// CMS Routes
router.route('/cms/banners').get(getAdminBanners).post(createAdminBanner);
router.delete('/cms/banners/:id', deleteAdminBanner);

// Withdrawal Routes
router.get('/withdrawals', getAdminWithdrawals);
router.put('/withdrawals/:id/status', updateWithdrawalStatus);

module.exports = router;
