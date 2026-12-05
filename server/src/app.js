require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const app = express();

const origins = (process.env.CLIENT_ORIGIN || 'http://localhost:5173').split(',').map((o) => o.trim());
app.use(cors({ origin: origins }));
app.use(express.json({ limit: '3mb' })); 

app.get('/api/health', (req, res) => res.json({ ok: true }));

// Bảo đảm đã kết nối DB trước khi xử lý API (cần cho Vercel/serverless)
app.use('/api', async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (err) {
    res.status(500).json({ message: 'Không thể kết nối cơ sở dữ liệu.', detail: err.message });
  }
});

app.use('/api/auth', require('./routes/auth'));
app.use('/api/accounts', require('./routes/accounts'));
app.use('/api/rooms', require('./routes/rooms'));
app.use('/api/invoices', require('./routes/invoices'));
app.use('/api/repairs', require('./routes/repairs'));

app.use('/api', (req, res) => res.status(404).json({ message: 'Không tìm thấy API.' }));

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: 'Lỗi máy chủ.' });
});

module.exports = app;
