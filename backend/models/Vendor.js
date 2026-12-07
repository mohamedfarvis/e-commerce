const mongoose = require('mongoose');

const vendorSchema = mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User'
    },
    storeName: {
        type: String,
        required: true
    },
    storeDescription: {
        type: String
    },
    storeLogo: {
        type: String
    },
    storeBanner: {
        type: String
    },
    rating: {
        type: Number,
        default: 0
    },
    numReviews: {
        type: Number,
        default: 0
    },
    isVerified: {
        type: Boolean,
        default: false
    },
    status: {
        type: String,
        enum: ['pending', 'approved', 'rejected'],
        default: 'pending'
    },
    commission: {
        type: Number,
        default: 10 // default 10%
    },
    bankDetails: {
        accountName: String,
        accountNumber: String,
        bankName: String,
        branch: String
    }
}, {
    timestamps: true
});

const Vendor = mongoose.model('Vendor', vendorSchema);

module.exports = Vendor;
