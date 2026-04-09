# 🎨 E-Commerce Frontend

## 📌 Giới thiệu
Frontend của hệ thống E-Commerce, xây dựng bằng Vue 3, cung cấp giao diện người dùng để mua sắm và quản lý tài khoản.

---

## 🚀 Công nghệ sử dụng
- Vue 3
- Vue Router
- Axios
- Bootstrap / CSS

---

## ⚙️ Chức năng

### 👤 User
- Đăng ký / Đăng nhập
- Xem danh sách sản phẩm
- Xem chi tiết sản phẩm
- Thêm vào giỏ hàng
- Thanh toán
- Xem lịch sử đơn hàng

---

## 📂 Cấu trúc thư mục

src/
│── assets/
│── components/
│── views/
│── router/
│── services/
│── store/ (nếu có)
└── main.js


---

## 🔧 Cài đặt

```bash
npm install

---

## ▶️ Chạy project

npm run dev

---

## 🌐 Cấu hình API

Tạo file .env:

VITE_API_URL=http://localhost:3000/api

---

## 🔗 Kết nối Backend

Frontend gọi API từ backend qua Axios:

axios.get(`${import.meta.env.VITE_API_URL}/products`)

---

## 📌 Tính năng nâng cao (optional)
Responsive UI
Loading skeleton
Toast notification
Form validation

---

## 📄 License

MIT