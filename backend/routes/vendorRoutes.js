const express = require('express');
const router = express.Router();
const {
    getVendorStats,
    getVendorProducts,
    getVendorOrders,
    addVendorProduct,
    updateVendorProduct,
    getVendorNotifications,
    updateVendorOrderStatus,
    updateVendorProfile,
    getVendorReports,
    requestWithdrawal,
    getWithdrawals
} = require('../controllers/vendorController');
const { protect, vendor } = require('../middleware/authMiddleware');

router.use(protect);
router.use(vendor);

router.get('/stats', getVendorStats);
router.get('/products', getVendorProducts);
router.get('/orders', getVendorOrders);
router.post('/products', addVendorProduct);
router.put('/products/:id', updateVendorProduct);
router.put('/profile', updateVendorProfile);
router.get('/notifications', getVendorNotifications);
router.put('/orders/:id/deliver', updateVendorOrderStatus);
router.get('/reports', getVendorReports);
router.post('/withdraw', requestWithdrawal);
router.get('/withdrawals', getWithdrawals);

module.exports = router;
