const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');
const Product = require('../models/Product');
const Category = require('../models/Category');
const User = require('../models/User');

dotenv.config({ path: path.join(__dirname, '../.env') });

const categoriesData = [
    { name: 'Electronics', image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=800' },
    { name: 'Fashion', image: 'https://images.unsplash.com/photo-1445205170230-053b830c6050?w=800' },
    { name: 'Home & Kitchen', image: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800' },
    { name: 'Beauty', image: 'https://images.unsplash.com/photo-1596462502278-27bfdc4033c8?w=800' },
    { name: 'Sports', image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=800' }
];

const vendorId = '69a01c44a374393e3a05a0d5';

const productsData = [
    // Electronics
    { name: 'iPhone 15 Pro Max', price: 450000, categoryName: 'Electronics', image: 'https://images.unsplash.com/photo-1696446701796-da61225697cc?w=800', description: 'Experience the power of the new iPhone 15 Pro Max with Titanium design.', brand: 'Apple', countInStock: 10 },
    { name: 'Sony WH-1000XM5', price: 95000, categoryName: 'Electronics', image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=800', description: 'Industry-leading noise canceling headphones.', brand: 'Sony', countInStock: 25 },
    { name: 'Samsung S24 Ultra', price: 420000, categoryName: 'Electronics', image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=800', description: 'The ultimate Android smartphone with AI features.', brand: 'Samsung', countInStock: 15 },
    { name: 'MacBook Air M2', price: 380000, categoryName: 'Electronics', image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800', description: 'Strikingly thin and fast MacBook Air.', brand: 'Apple', countInStock: 8 },

    // Fashion
    { name: 'Premium Leather Jacket', price: 25000, categoryName: 'Fashion', image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800', description: 'High-quality genuine leather jacket for a bold look.', brand: 'UrbanStyle', countInStock: 20 },
    { name: 'Classic White Sneakers', price: 12000, categoryName: 'Fashion', image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800', description: 'Versatile white sneakers for everyday comfort.', brand: 'Nike', countInStock: 50 },
    { name: 'Silk Summer Dress', price: 8500, categoryName: 'Fashion', image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=800', description: 'Elegant silk dress perfect for summer evenings.', brand: 'Luxe', countInStock: 30 },
    { name: 'Designer Wrist Watch', price: 45000, categoryName: 'Fashion', image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800', description: 'Luxury timepiece with sapphire glass.', brand: 'Rolex', countInStock: 5 },

    // Home & Kitchen
    { name: 'Air Fryer Pro', price: 35000, categoryName: 'Home & Kitchen', image: 'https://images.unsplash.com/photo-1585515320310-259814833e62?w=800', description: 'Healthy cooking with little to no oil.', brand: 'Philips', countInStock: 40 },
    { name: 'Coffee Espresso Machine', price: 85000, categoryName: 'Home & Kitchen', image: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=800', description: 'Brew professional quality coffee at home.', brand: 'DeLonghi', countInStock: 12 },
    { name: 'Smart Vacuum Cleaner', price: 120000, categoryName: 'Home & Kitchen', image: 'https://images.unsplash.com/photo-1518640467707-6811f4a6ab73?w=800', description: 'Automatic cleaning for your entire home.', brand: 'Xiaomi', countInStock: 18 },
    { name: 'Non-Stick Cookware Set', price: 18000, categoryName: 'Home & Kitchen', image: 'https://images.unsplash.com/photo-1584990344468-ca0cc4612e81?w=800', description: 'Premium non-stick pots and pans.', brand: 'Tefal', countInStock: 25 },

    // Beauty
    { name: 'Hydrating Face Serum', price: 4500, categoryName: 'Beauty', image: 'https://images.unsplash.com/photo-1620916566398-39f1143af7be?w=800', description: 'Deeply hydrates and rejuvenates the skin.', brand: 'Glow', countInStock: 100 },
    { name: 'Matte Lipstick Set', price: 3500, categoryName: 'Beauty', image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=800', description: 'Long-lasting matte finish in vibrant colors.', brand: 'MAC', countInStock: 60 },
    { name: 'Organic Shampoo', price: 2800, categoryName: 'Beauty', image: 'https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?w=800', description: 'Natural ingredients for healthy hair.', brand: 'EcoHair', countInStock: 80 },
    { name: 'Face Sculpting Kit', price: 7500, categoryName: 'Beauty', image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800', description: 'Professional contouring and highlight kit.', brand: 'Fenty', countInStock: 35 },

    // Sports
    { name: 'Premium Yoga Mat', price: 6500, categoryName: 'Sports', image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800', description: 'Extra thick non-slip yoga mat.', brand: 'Lululemon', countInStock: 45 },
    { name: 'Adjustable Dumbbell Set', price: 45000, categoryName: 'Sports', image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800', description: 'Space-saving weights for home workout.', brand: 'Bowflex', countInStock: 20 },
    { name: 'Mountain Bike Pro', price: 185000, categoryName: 'Sports', image: 'https://images.unsplash.com/photo-1532298229144-0ee0557ff62a?w=800', description: 'All-terrain biking with advanced gears.', brand: 'Giant', countInStock: 5 },
    { name: 'Boxing Gloves', price: 9500, categoryName: 'Sports', image: 'https://images.unsplash.com/photo-1583473848882-f9a5bc7fd2ee?w=800', description: 'Pro-grade protection for training.', brand: 'Everlast', countInStock: 30 }
];

const seedDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to DB...');

        // Clear existing categories and products (Optional - depends on requirements)
        // await Category.deleteMany({});
        // await Product.deleteMany({});

        // Create Categories
        for (const catData of categoriesData) {
            await Category.findOneAndUpdate(
                { name: catData.name },
                catData,
                { upsert: true, new: true }
            );
        }
        console.log('Categories seeded/updated.');

        const allCategories = await Category.find({});
        const categoryMap = {};
        allCategories.forEach(c => categoryMap[c.name] = c._id);

        // Create Products
        for (const prodData of productsData) {
            const { categoryName, ...rest } = prodData;
            await Product.findOneAndUpdate(
                { name: prodData.name },
                {
                    ...rest,
                    category: categoryMap[categoryName],
                    vendor: vendorId,
                    isApproved: true
                },
                { upsert: true, new: true }
            );
        }
        console.log('Products seeded/updated.');

        mongoose.connection.close();
        console.log('Connection closed.');
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

seedDB();
