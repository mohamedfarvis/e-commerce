const mongoose = require('mongoose');

const withdrawalSchema = mongoose.Schema({
    vendor: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User'
    },
    amount: {
        type: Number,
        required: true
    },
    status: {
        type: String,
        required: true,
        enum: ['pending', 'approved', 'paid', 'rejected'],
        default: 'pending'
    },
    bankDetails: {
        accountName: String,
        accountNumber: String,
        bankName: String,
        branch: String
    },
    requestedAt: {
        type: Date,
        default: Date.now
    },
    processedAt: {
        type: Date
    },
    transactionId: {
        type: String
    },
    notes: {
        type: String
    }
}, {
    timestamps: true
});

const Withdrawal = mongoose.model('Withdrawal', withdrawalSchema);

module.exports = Withdrawal;
