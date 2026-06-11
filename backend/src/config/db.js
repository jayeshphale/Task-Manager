const mongoose = require('mongoose');
const ApiError = require('../utils/ApiError');

const connectDB = async (mongoUri) => {
  try {
    await mongoose.connect(mongoUri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('MongoDB connected');
  } catch (err) {
    console.error('MongoDB connection error', err.message);
    throw new ApiError(500, 'Database connection failed');
  }
};

module.exports = connectDB;
