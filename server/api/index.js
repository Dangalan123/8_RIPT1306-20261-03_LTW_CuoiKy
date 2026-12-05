// Entry cho Vercel (serverless): kết nối DB (có cache) rồi giao request cho Express
const app = require('../src/app');
const connectDB = require('../src/config/db');

module.exports = async (req, res) => {
  try {
    await connectDB();
  } catch (e) {
    return res.status(500).json({ message: 'Không kết nối được cơ sở dữ liệu.' });
  }
  return app(req, res);
};
