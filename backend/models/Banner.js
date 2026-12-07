const mongoose = require('mongoose');

const bannerSchema = mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    image: {
        type: String,
        required: true
    },
    link: {
        type: String
    },
    offerText: {
        type: String
    },
    isActive: {
        type: Boolean,
        default: true
    },
    position: {
        type: String,
        enum: ['hero', 'main', 'sidebar', 'footer'],
        default: 'hero'
    }
}, {
    timestamps: true
});

const Banner = mongoose.model('Banner', bannerSchema);

module.exports = Banner;
