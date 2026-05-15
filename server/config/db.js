const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGO_URI?.trim();

    if (!mongoUri) {
      throw new Error('MONGO_URI is not set in server/.env');
    }

    let connectionString = mongoUri;
    if (!/[?&]retryWrites=/.test(connectionString)) {
      connectionString += connectionString.includes('?')
        ? '&retryWrites=true&w=majority'
        : '?retryWrites=true&w=majority';
    }

    const conn = await mongoose.connect(connectionString, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 10000,
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error('MongoDB connection error:', error.message);
    if (error.message.includes('whitelist') || error.message.includes('IP address')) {
      console.error('Atlas access issue: verify your current IP is whitelisted in MongoDB Atlas and your cluster is running.');
    }
    process.exit(1);
  }
};

module.exports = connectDB;