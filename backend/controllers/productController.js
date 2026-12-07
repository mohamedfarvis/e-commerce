const Product = require('../models/Product');
const Category = require('../models/Category');

// @desc    Get all products
// @route   GET /api/products
// @access  Public
const getProducts = async (req, res) => {
    const { category, keyword, sort, limit, minPrice, maxPrice } = req.query;
    let query = {};

    if (category) {
        query.category = category;
    }

    if (keyword) {
        query.$or = [
            { name: { $regex: keyword, $options: 'i' } },
            { brand: { $regex: keyword, $options: 'i' } },
            { description: { $regex: keyword, $options: 'i' } }
        ];
    }

    if (minPrice || maxPrice) {
        query.price = {};
        if (minPrice) query.price.$gte = Number(minPrice);
        if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    let productQuery = Product.find(query).populate('category vendor', 'name storeName');

    if (sort === 'newest') {
        productQuery = productQuery.sort({ createdAt: -1 });
    } else if (sort === 'priceLow') {
        productQuery = productQuery.sort({ price: 1 });
    } else if (sort === 'priceHigh') {
        productQuery = productQuery.sort({ price: -1 });
    } else {
        productQuery = productQuery.sort({ createdAt: -1 }); // default
    }

    if (limit) {
        productQuery = productQuery.limit(Number(limit));
    }

    const products = await productQuery;
    res.json(products);
};

// @desc    Get single product details
// @route   GET /api/products/:id
// @access  Public
const getProductById = async (req, res) => {
    const product = await Product.findById(req.params.id).populate('category vendor', 'name storeName');

    if (product) {
        res.json(product);
    } else {
        res.status(404).json({ message: 'Product not found' });
    }
};

// @desc    Create a product
// @route   POST /api/products
// @access  Private/Vendor
const createProduct = async (req, res) => {
    const { name, price, description, image, brand, category, countInStock } = req.body;

    const product = new Product({
        name,
        price,
        user: req.user._id,
        vendor: req.user._id, // Assume vendor is the user for now
        image: image || '/images/sample.jpg',
        brand,
        category,
        countInStock,
        numReviews: 0,
        description
    });

    const createdProduct = await product.save();

    // Notify Admins
    const { notifyAdmins } = require('./notificationController');
    notifyAdmins(
        'New Product Submission',
        `Vendor has submitted product "${createdProduct.name}" for review.`,
        'system'
    );

    res.status(201).json(createdProduct);
};

module.exports = {
    getProducts,
    getProductById,
    createProduct
};
