const mongoose = require('mongoose');

const connectDb = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI || process.env.MONGO_URL);
    console.log(`Connected to Database: ${conn.connection.host}`);
  } catch (error) {
    console.error(' Database connection error:', error);
    process.exit(1);
  }
};

module.exports = connectDb;
