// Chạy local: npm run dev. Trên Vercel file này chỉ export app (không listen).
require('dotenv').config();
const app = require('./app');
const connectDB = require('./config/db');

if (require.main === module) {
  const start = async () => {
    if (!process.env.JWT_SECRET) throw new Error('Thiếu JWT_SECRET trong file .env');
    await connectDB();
    const port = process.env.PORT || 5000;
    app.listen(port, () => console.log(`Server chạy tại http://localhost:${port}`));
  };

  start().catch((err) => {
    console.error(err.message);
    process.exit(1);
  });
}

module.exports = app;
