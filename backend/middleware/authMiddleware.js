const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            token = req.headers.authorization.split(/\s+/)[1]?.trim();
            console.log('Received token:', token); // Debugging

            // Special bypass for demo tokens
            if (token === 'secret_admin_token') {
                req.user = { _id: '000000000000000000000101', name: 'System Admin', role: 'admin' };
                return next();
            }
            if (token === 'secret_vendor_token') {
                req.user = { _id: '000000000000000000000202', name: 'Premium Store', role: 'vendor' };
                return next();
            }

            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            req.user = await User.findById(decoded.id).select('-password');
            next();
        } catch (error) {
            console.error(error);
            return res.status(401).json({ message: 'Not authorized, token failed' });
        }
    }

    if (!token) {
        res.status(401).json({ message: 'Not authorized, no token' });
    }
};

const admin = (req, res, next) => {
    if (req.user && req.user.role === 'admin') {
        next();
    } else {
        res.status(401).json({ message: 'Not authorized as an admin' });
    }
};

const vendor = async (req, res, next) => {
    if (req.user && (req.user.role === 'vendor' || req.user.role === 'admin')) {
        if (req.user.role === 'vendor') {
            const Vendor = require('../models/Vendor');
            const vendorProfile = await Vendor.findOne({ user: req.user._id });

            if (!vendorProfile) {
                return res.status(404).json({ message: 'Vendor profile not found' });
            }

            if (vendorProfile.status === 'pending') {
                return res.status(403).json({
                    message: 'Your vendor account is pending approval by the admin.',
                    status: 'pending'
                });
            }

            if (vendorProfile.status === 'rejected') {
                return res.status(403).json({
                    message: 'Your vendor account application was rejected. Please contact support.',
                    status: 'rejected'
                });
            }
        }
        next();
    } else {
        res.status(401).json({ message: 'Not authorized as a vendor' });
    }
};

module.exports = { protect, admin, vendor };
