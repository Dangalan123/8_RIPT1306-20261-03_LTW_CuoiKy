require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();

const origins = (process.env.CLIENT_ORIGIN || 'http://localhost:5173').split(',').map((o) => o.trim());
app.use(cors({ origin: origins }));
app.use(express.json({ limit: '3mb' })); 

app.get('/api/health', (req, res) => res.json({ ok: true }));
app.use('/api/auth', require('./routes/auth'));
app.use('/api/accounts', require('./routes/accounts'));
app.use('/api/rooms', require('./routes/rooms'));
app.use('/api/invoices', require('./routes/Invoices'));
app.use('/api/repairs', require('./routes/repairs'));

app.use('/api', (req, res) => res.status(404).json({ message: 'Không tìm thấy API.' }));

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: 'Lỗi máy chủ.' });
});

module.exports = app;
