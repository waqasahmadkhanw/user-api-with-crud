 User Authentication API (Node.js + Express + MongoDB)

A production-ready authentication system built using Node.js, Express, MongoDB, JWT, Multer, and Cloudinary.

---

## 📌 Features

- ✅ User Registration
- ✅ Login with JWT Authentication
- ✅ Access & Refresh Token System
- ✅ Secure HTTP-only Cookies
- ✅ Password Hashing (bcrypt)
- ✅ File Upload (Multer)
- ✅ Cloudinary Image Upload
- ✅ Protected Routes (JWT Middleware)
- ✅ Change Password
- ✅ Update Profile
- ✅ Logout (Token Invalidation)

---

## 🛠️ Tech Stack

- Node.js
- Express.js
- MongoDB + Mongoose
- JWT (jsonwebtoken)
- bcrypt
- Multer
- Cloudinary
- dotenv

---

## 📂 Project Structure


src/
│
├── controllers/
│ └── user.controller.js
│
├── models/
│ └── user.model.js
│
├── routes/
│ └── user.routes.js
│
├── middlewares/
│ ├── auth.middleware.js
│ └── multer.middleware.js
│
├── utils/
│ ├── ApiError.js
│ ├── ApiResponse.js
│ ├── asyncHandler.js
│ └── cloudinary.js
│
├── db/
│ └── index.js
│
├── app.js
└── index.js


---

## ⚙️ Environment Variables

Create a `.env` file in root:


PORT=8000
MONGODB_URI=your_mongodb_connection_string

ACCESS_TOKEN_SECRET=your_access_secret
ACCESS_TOKEN_EXPIRY=1d

REFRESH_TOKEN_SECRET=your_refresh_secret
REFRESH_TOKEN_EXPIRY=7d

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret


---

## 🔐 Authentication Flow

### 📝 Register

1. User sends data + avatar image
2. Avatar uploaded to Cloudinary
3. Password hashed
4. User stored in database
5. Sensitive fields removed from response

---

### 🔑 Login

1. Validate email/username + password
2. Generate:
   - Access Token
   - Refresh Token
3. Save refresh token in DB
4. Send tokens in HTTP-only cookies

---

### 🔄 Refresh Token

1. Client sends refresh token
2. Server verifies JWT
3. Match with DB refresh token
4. Generate new access token

---

### 🚪 Logout

1. Remove refresh token from DB
2. Clear cookies

---

## 📡 API Routes

### Public Routes

| Method | Endpoint | Description |
|--------|----------|------------|
| POST | `/api/v1/users/register` | Register user |
| POST | `/api/v1/users/login` | Login |
| POST | `/api/v1/users/refresh-token` | Refresh access token |

---

### Protected Routes (JWT Required)

| Method | Endpoint | Description |
|--------|----------|------------|
| POST | `/logout` | Logout |
| POST | `/change-password` | Change password |
| GET | `/current-user` | Get current user |
| PATCH | `/update-account` | Update profile |
| PATCH | `/avatar` | Update avatar |

---

## 🔒 Security Features

- Password hashing with bcrypt
- JWT authentication
- Refresh token rotation
- HTTP-only cookies
- Secure flag enabled
- Centralized error handling
- Async error wrapper

---

## 🚀 How to Run

### 1️⃣ Install dependencies


npm install


### 2️⃣ Start development server


npm run dev


or


nodemon src/index.js


---

## 🧠 Architecture Highlights

- Clean MVC structure
- Middleware-based authentication
- Centralized error handling
- Reusable response format
- Token rotation strategy
- Secure cookie handling

---

## 🏆 Production Improvements (Next Level)

- Add Rate Limiter (express-rate-limit)
- Add Helmet for security headers
- Add Request Validation (Joi/Zod)
- Add Winston/Pino Logger
- Add Swagger API Docs
- Add Redis for token blacklisting

---

## 👨‍💻 Author
WAQAS ahmad khan
Built as part of a full MERN backend authentication system.

---

## 📜 License

This project is for educational and production learning purposes.