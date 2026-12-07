const jwt = require('jsonwebtoken');
const User = require('../models/User');

//
const requireAuth = async (req, res, next) => {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) return res.status(401).json({ message: 'Chưa đăng nhập.' });

  let payload;
  try {
    payload = jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    return res.status(401).json({ message: 'Phiên đăng nhập không hợp lệ hoặc đã hết hạn.' });
  }

  // Luôn đọc lại user từ DB
  const user = await User.findById(payload.id);
  if (!user || user.status !== 'Đã duyệt') {
    return res.status(401).json({ message: 'Tài khoản không còn hiệu lực.' });
  }

  req.user = user;
  next();
};

// auth  khach
const optionalAuth = async (req, res, next) => {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (token) {
    try {
      const payload = jwt.verify(token, process.env.JWT_SECRET);
      const user = await User.findById(payload.id);
      if (user && user.status === 'Đã duyệt') req.user = user;
    } catch {
    }
  }
  next();
};
//auth user 
const requireRole =
  (...roles) =>
  (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: 'Bạn không có quyền thực hiện thao tác này.' });
    }
    next();
  };

module.exports = { requireAuth, optionalAuth, requireRole };
