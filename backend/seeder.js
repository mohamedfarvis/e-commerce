const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Product = require('./models/Product');
const Category = require('./models/Category');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const categories = [
    { name: 'Electronics', image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=500', description: 'Gadgets and gear' },
    { name: 'Fashion', image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=500', description: 'Latest styles' },
    { name: 'Home & Kitchen', image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=500', description: 'Best for home' },
    { name: 'Beauty', image: 'https://images.unsplash.com/photo-1596462502278-27bfdc4033c8?w=500', description: 'Skincare and more' },
];

const importData = async () => {
    try {
        await User.deleteMany();
        await Product.deleteMany();
        await Category.deleteMany();

        const createdCategories = await Category.insertMany(categories);

        const adminUser = await User.create({
            name: 'Super Admin',
            email: 'admin@buytoday.lk',
            password: 'Admin@Secret#2026',
            role: 'admin'
        });

        const vendorUser = await User.create({
            name: 'Premium Vendor',
            email: 'vendor@jasee.buy',
            password: 'password123',
            role: 'vendor'
        });

        const products = [
            {
                name: 'Ultraslim Laptop X1',
                image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500',
                description: 'High performance laptop with 16GB RAM and 512GB SSD',
                brand: 'TechNova',
                category: createdCategories[0]._id,
                price: 1200,
                countInStock: 10,
                vendor: vendorUser._id,
                rating: 4.5,
                numReviews: 12
            },
            {
                name: 'Wireless Noise Cancelling Headphones',
                image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
                description: 'Experience pure sound with noise cancellation',
                brand: 'AudioMax',
                category: createdCategories[0]._id,
                price: 250,
                countInStock: 25,
                vendor: vendorUser._id,
                rating: 4.8,
                numReviews: 45
            },
            {
                name: 'Designer Casual Hoodie',
                image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500',
                description: 'Comfortable and stylish casual wear',
                brand: 'Vogue',
                category: createdCategories[1]._id,
                price: 55,
                countInStock: 100,
                vendor: vendorUser._id,
                rating: 4.2,
                numReviews: 28
            }
        ];

        await Product.insertMany(products);

        console.log('Data Imported!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

if (process.argv[2] === '-d') {
    // destroy data logic
} else {
    importData();
}
