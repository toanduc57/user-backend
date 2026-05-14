// server.js - Entry point của ứng dụng Backend

const express    = require('express');
const cors       = require('cors');
const { initDB } = require('./database');

const app  = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Route kiểm tra server hoạt động
app.get('/', (req, res) => {
  res.json({
    message: '🚀 Server đang chạy!',
    endpoints: ['GET /api/users', 'GET /api/users/:id']
  });
});

// Khởi tạo DB trước, sau đó mới đăng ký routes và listen
initDB().then(() => {
  // Import routes SAU KHI db đã sẵn sàng
  const usersRoute = require('./routes/users');
  app.use('/api/users', usersRoute);

  app.listen(PORT, () => {
    console.log(`✅ Server đang chạy tại http://localhost:${PORT}`);
    console.log(`📋 Thử API: http://localhost:${PORT}/api/users`);
  });
}).catch(err => {
  console.error('❌ Không thể khởi tạo database:', err);
  process.exit(1);
});
