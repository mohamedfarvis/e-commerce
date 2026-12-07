const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const morgan = require('morgan');
const bodyParser = require('body-parser');
const connectDB = require('./config/db');

// Load environment variables
dotenv.config();

// Connect to Database
connectDB();

const app = express();

// Middleware
app.use(cors());

// Global Wishlist Debugging Middleware
app.use((req, res, next) => {
    if (req.url.includes('wishlist')) {
        console.log(`[GLOBAL WISHLIST LOG] ${req.method} ${req.url}`);
    }
    next();
});

app.use(morgan('dev'));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Basic Route
app.get('/', (req, res) => {
    res.send('Jasee.buy API is running...');
});

// Routes Implementation
app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/products', require('./routes/productRoutes'));
app.use('/api/categories', require('./routes/categoryRoutes'));
app.use('/api/orders', require('./routes/orderRoutes'));
app.use('/api/admin', require('./routes/adminRoutes'));
app.use('/api/vendor', require('./routes/vendorRoutes'));
app.use('/api/subscribers', require('./routes/subscriberRoutes'));
app.use('/api/notifications', require('./routes/notificationRoutes'));
app.use('/api/upload', require('./routes/uploadRoutes'));
app.use('/api/wishlist', (req, res, next) => {
    console.log(`[WISHLIST DEBUG] ${req.method} ${req.originalUrl}`);
    next();
}, require('./routes/wishlistRoutes'));

// Public Banners Route for Homepage CMS
app.get('/api/banners', async (req, res) => {
    try {
        const Banner = require('./models/Banner');
        const banners = await Banner.find({ isActive: true }).sort({ createdAt: -1 });
        res.json(banners);
    } catch (e) {
        res.status(500).json([]);
    }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});
