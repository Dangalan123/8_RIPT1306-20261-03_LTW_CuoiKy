# 9_LTW_CuoiKy - Hệ thống Quản lý Nhà trọ

## 1. Cấu trúc thư mục
- `client/`: Frontend (React, Vite, Tailwind CSS, Redux Toolkit, Axios)
- `server/`: Backend (Node.js, Express, MongoDB + Mongoose, JWT)

## 2. Chạy dự án

### Backend (`server`)
```bash
cd server
npm install mongoose tai thu vien mongoose
npm install
npm install dotenv        # doc url

cp .env.example .env      # exampl format da co san
                          # da setup truoc khong can run seed
npm run dev               # http://localhost:5000
```

### Frontend (`client`)
```bash
cd client
npm install mongoose 
npm install
npm run dev               # http://localhost:5173 (tự chuyển /api sang server :5000)
```

### Tài khoản mẫu (sau `npm run seed`)
| Vai trò | Email | Ghi chú |
|---|---|---|
| Chủ trọ | chutro@nhatro.vn | |
| Người thuê | nguyenvanan@nhatro.vn | P.101 |
| Người thuê | tranthibinh@nhatro.vn | P.201 |
| Người thuê | lehoangcuong@nhatro.vn | đang chờ duyệt |

Xem chi tiết các thay đổi và cách kiểm thử trong `HUONG_DAN.md`.
