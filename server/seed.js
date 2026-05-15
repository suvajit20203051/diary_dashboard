const mongoose = require('mongoose');
const Product = require('./models/Product');
const User = require('./models/User');
const DailyEntry = require('./models/DailyEntry');
require('dotenv').config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected');
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

const seedData = async () => {
  try {
    // Clear existing data
    await Product.deleteMany();
    await User.deleteMany();
    await DailyEntry.deleteMany();

    // Create products
    const products = [
      { name: 'Milk', price: 50 },
      { name: 'Curd', price: 80 },
      { name: 'Paneer', price: 200 }
    ];

    await Product.insertMany(products);
    console.log('Products seeded');

    // Create sample admin user
    const adminUser = new User({
      name: 'Admin User',
      email: 'admin@example.com',
      phone: '1234567890',
      address: 'Admin Address',
      role: 'admin',
      firebaseUID: 'admin-user-uid'
    });
    await adminUser.save();
    console.log('Admin user created');

    // Only core products and admin user are seeded. Customers and entries are created through real registration and usage.

    console.log('Database seeded successfully!');
    process.exit();
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
};

connectDB().then(() => {
  seedData();
});