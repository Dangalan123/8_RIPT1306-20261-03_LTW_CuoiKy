
const mongoose = require('mongoose');
const dns = require('node:dns');

// Chỉ đổi DNS sang Google khi chạy ở máy cá nhân (local), trên Vercel giữ mặc định
if (process.env.NODE_ENV !== 'production') {
  dns.setServers(['8.8.8.8', '8.8.4.4']);
}

const connectDB = async () => {
  const uri = (process.env.MONGODB_URI || '').trim();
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
