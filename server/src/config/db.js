
const mongoose = require('mongoose');
const dns = require('node:dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);

const connectDB = async () => {
  if (mongoose.connection.readyState === 1) return; // đã kết nối (tái sử dụng khi serverless)
  const uri = (process.env.MONGODB_URI || '').trim();
  // Cố định tên database để lần chạy nào cũng dùng cùng một DB (mặc định: nhatro)
  const dbName = (process.env.MONGODB_DB || 'nhatro').trim();

  if (!uri) {
    throw new Error('Thiếu MONGODB_URI trong file .env');
  }

  try {
    await mongoose.connect(uri, { dbName });
    console.log(`Đã kết nối MongoDB (database: ${mongoose.connection.name})`);
  } catch (error) {
    console.error('Lỗi kết nối MongoDB:', error);
    throw error;
  }
};

module.exports = connectDB;
