const mongoose = require('mongoose');
const dns = require('node:dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);

let connecting = null; // dùng chung 1 lần kết nối khi nhiều request đến cùng lúc (serverless)

const connectDB = async () => {
  if (mongoose.connection.readyState === 1) return;
  if (connecting) return connecting;

  const uri = (process.env.MONGODB_URI || '').trim();
  // Cố định tên database để lần chạy nào cũng dùng cùng một DB (mặc định: nhatro)
  const dbName = (process.env.MONGODB_DB || 'nhatro').trim();

  if (!uri) {
    throw new Error('Thiếu MONGODB_URI trong biến môi trường');
  }

  connecting = mongoose
    .connect(uri, { dbName, serverSelectionTimeoutMS: 8000 })
    .then(() => {
      console.log(`Đã kết nối MongoDB (database: ${mongoose.connection.name})`);
    })
    .catch((error) => {
      console.error('Lỗi kết nối MongoDB:', error.message);
      throw error;
    })
    .finally(() => {
      connecting = null;
    });

  return connecting;
};

module.exports = connectDB;
