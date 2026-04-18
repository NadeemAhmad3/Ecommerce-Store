# 🛒 MERN E-Commerce Platform

<div align="center">

[![React](https://img.shields.io/badge/React-18.0+-blue?logo=react)](https://react.dev)
[![Node.js](https://img.shields.io/badge/Node.js-21.0+-green?logo=node.js)](https://nodejs.org)
[![MongoDB](https://img.shields.io/badge/MongoDB-Latest-green?logo=mongodb)](https://www.mongodb.com)
[![Express](https://img.shields.io/badge/Express.js-4.0+-yellow?logo=express)](https://expressjs.com)
[![Material-UI](https://img.shields.io/badge/Material--UI-5.0+-blue?logo=mui)](https://mui.com)
[![Redux Toolkit](https://img.shields.io/badge/Redux%20Toolkit-Latest-764ABC?logo=redux)](https://redux-toolkit.js.org)
[![License](https://img.shields.io/badge/License-Custom-red)](LICENSE)

A **full-stack, production-ready e-commerce platform** built with the MERN stack (MongoDB, Express.js, React, Node.js), featuring Redux Toolkit for state management and Material-UI for a premium user interface. Designed for scalability, security, and seamless user experience.

**⚠️ [IMPORTANT: Read LICENSE - Attribution Required](LICENSE)**

[🚀 Live Demo](#) • [📖 Documentation](#project-setup) • [🐛 Report Bug](#contact) • [💡 Request Feature](#contact)

</div>

---

## 📸 Project Showcase

![E-Commerce Homepage](https://github.com/RishiBakshii/mern-ecommerce/blob/main/frontend/src/assets/images/front.png?raw=true)
![E-Commerce Banner](https://github.com/RishiBakshii/mern-ecommerce/blob/main/frontend/src/assets/images/banner3.jpg?raw=true)

---

## ✨ Key Features

### 👤 **User Features**

- 🔐 **Secure Authentication**
  - Signup, Login, Logout
  - OTP-based email verification
  - Password reset via secure tokens
  - JWT-based session management

- 📝 **Product Reviews**
  - Write, edit, and delete reviews
  - Real-time star ratings
  - Instant percentage calculations

- ❤️ **Wishlist Management**
  - Add/remove products
  - Quick-add to cart from wishlist
  - Persistent storage

- 🛒 **Shopping Cart**
  - Add/remove/update product quantities
  - Real-time price calculations
  - Empty cart state handling

- 📦 **Order Management**
  - Create and place orders
  - View complete order history
  - Track order status
  - Re-order previously purchased items

- 👤 **Profile Management**
  - Update user information
  - Manage multiple delivery addresses
  - Edit and delete saved addresses

### 🛠️ **Admin Features**

- 📊 **Product Management**
  - Add new products with full details
  - Edit product information
  - Soft-delete products
  - Manage inventory and stock levels
  - Upload product images

- 📋 **Order Management**
  - View all orders
  - Update order status
  - Track order details
  - Manage order fulfillment

- 👥 **User Analytics**
  - View user statistics
  - Monitor user activity

### 🎨 **Premium UI/UX**

- 🎯 **Modern Design**
  - Material-UI components
  - Responsive design (Mobile, Tablet, Desktop)
  - Smooth animations with Framer Motion
  - Professional color scheme with red theme (`#dc2626`)

- ⚡ **Performance Optimized**
  - Code splitting and lazy loading
  - Optimized images
  - Efficient state management

- 🔔 **User Feedback**
  - Toast notifications (react-toastify)
  - Loading states
  - Error handling

---

## 🏗️ Tech Stack

### **Frontend**
- ⚛️ **React 18** - UI library
- 🎨 **Material-UI (MUI)** - Component library
- 🔄 **Redux Toolkit** - State management
- 🎭 **Framer Motion** - Animations
- 🎨 **Lottie React** - Animated illustrations
- 📡 **Axios** - HTTP client
- 🎣 **React Hook Form** - Form management
- 📱 **React Router** - Navigation

### **Backend**
- 🟢 **Node.js** - Runtime environment
- 🚂 **Express.js** - Web framework
- 💾 **MongoDB** - NoSQL database
- 🔐 **JWT** - Authentication
- 🔒 **Bcrypt** - Password hashing
- 📧 **Nodemailer** - Email service
- ✅ **Mongoose** - ODM

### **Tools & Services**
- 📦 **npm** - Package manager
- 🔄 **Nodemon** - Development server
- 🗂️ **Postman** - API testing
- 🖥️ **VS Code** - Code editor

---

## 📂 Project Structure

```
mern-ecommerce-main/
│
├── frontend/                          # React frontend application
│   ├── public/
│   ├── src/
│   │   ├── app/
│   │   │   └── store.js              # Redux store configuration
│   │   ├── features/                 # Feature-based modules
│   │   │   ├── auth/                 # Authentication
│   │   │   ├── products/             # Product management
│   │   │   ├── cart/                 # Shopping cart
│   │   │   ├── wishlist/             # Wishlist
│   │   │   ├── orders/               # Order history
│   │   │   ├── checkout/             # Checkout flow
│   │   │   ├── address/              # Address management
│   │   │   └── admin/                # Admin dashboard
│   │   ├── pages/                    # Page components
│   │   ├── assets/                   # Images and animations
│   │   ├── config/                   # Configuration files
│   │   └── App.js
│   └── package.json
│
├── backend/                          # Express backend application
│   ├── controllers/                  # Route handlers
│   ├── models/                       # Database schemas
│   ├── routes/                       # API routes
│   ├── middleware/                   # Custom middleware
│   ├── database/                     # Database configuration
│   ├── utils/                        # Helper functions
│   ├── seed/                         # Database seeding
│   ├── index.js
│   ├── package.json
│   └── vercel.json
│
├── README.md
└── LICENSE
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** v21.0 or later
- **npm** v10.0 or later
- **MongoDB** (Local or Atlas)
- **Git**

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/NadeemAhmad3/mern-ecommerce.git
cd mern-ecommerce
```

### 2️⃣ Install Dependencies

#### Frontend Setup
```bash
cd frontend
npm install
```

#### Backend Setup
```bash
cd backend
npm install
```

### 3️⃣ Environment Variables Configuration

#### Backend `.env` File
Create a `.env` file in the `backend` directory:

```bash
# Database
MONGO_URI="mongodb://localhost:27017/ecommerce"

# Server
PORT=8000
ORIGIN="http://localhost:3000"
PRODUCTION="false"

# Authentication
SECRET_KEY="your-super-secret-key-change-this"
LOGIN_TOKEN_EXPIRATION="30d"
PASSWORD_RESET_TOKEN_EXPIRATION="2m"
OTP_EXPIRATION_TIME="120000"
COOKIE_EXPIRATION_DAYS="30"

# Email Configuration (Gmail)
EMAIL="your-email@gmail.com"
PASSWORD="your-app-specific-password"

# Optional: Third-party Services
# STRIPE_SECRET_KEY="your-stripe-key"
# PAYPAL_CLIENT_ID="your-paypal-id"
```

**📌 Note:** For Gmail, enable 2-Factor Authentication and generate an App-Specific Password.

#### Frontend `.env` File
Create a `.env` file in the `frontend` directory:

```bash
REACT_APP_BASE_URL="http://localhost:8000"
```

### 4️⃣ Seed the Database (Optional)

Populate your database with sample data:

```bash
cd backend
npm run seed
```

**Demo Credentials:**
```
Email: demo@gmail.com
Password: helloWorld@123
```

### 5️⃣ Start Development Servers

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```
Server runs on: `http://localhost:8000`

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```
Application runs on: `http://localhost:3000`

---

## 📱 Application Features

### 🎯 **User Dashboard**
- View personalized recommendations
- Quick access to orders and wishlist
- Browse all products with filters

### 🛍️ **Product Browsing**
- Search and filter products by category, brand, price
- View detailed product information
- Read customer reviews and ratings
- Add to cart or wishlist instantly

### 🏪 **Shopping Cart**
- Add/remove items
- Adjust quantities
- Apply discount codes
- Real-time price updates

### 💳 **Checkout Process**
- Select or add delivery address
- Choose payment method
- Order summary
- Order confirmation

### 📦 **Order Tracking**
- View order history
- Check delivery status
- Track order progress
- Download invoices

### ❤️ **Wishlist**
- Save favorite products
- Quick-add to cart
- Share wishlist
- Remove items

### 👤 **Account Management**
- Update profile information
- Manage multiple addresses
- Change password
- View transaction history

### 🛠️ **Admin Dashboard**
- Manage products (CRUD operations)
- Manage orders and fulfillment
- View sales analytics
- User management

---

## 🔐 Security Features

- ✅ **Password Hashing** - Bcrypt encryption
- ✅ **JWT Authentication** - Secure token-based auth
- ✅ **Email Verification** - OTP validation
- ✅ **CORS Protection** - Cross-origin restrictions
- ✅ **Input Validation** - Server & client-side
- ✅ **SQL Injection Prevention** - MongoDB sanitization
- ✅ **XSS Protection** - React security
- ✅ **Rate Limiting** - API protection
- ✅ **Secure Cookies** - HttpOnly, Secure flags

---

## 🎨 UI/UX Highlights

### Design System
- **Color Scheme:** Professional red theme (`#dc2626`) with neutral grays
- **Typography:** Clean, hierarchical font system
- **Spacing:** 8px grid system for consistency
- **Animations:** Smooth transitions with Framer Motion
- **Icons:** Material Design Icons
- **Responsive:** Mobile-first approach

### Components Used
- Custom styled Paper cards
- Animated buttons with hover states
- Toast notifications
- Loading skeletons
- Modal dialogs
- Form validation
- Lottie animations

---

## 📊 Database Schema

### Collections
- **Users** - User accounts and authentication
- **Products** - Product catalog
- **Orders** - Order records
- **Cart** - User shopping carts
- **Reviews** - Product reviews and ratings
- **Wishlist** - Saved items
- **Addresses** - Delivery addresses
- **Categories** - Product categories
- **Brands** - Brand information

---

## 🔄 API Endpoints

### Authentication
- `POST /api/auth/register` - User signup
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `POST /api/auth/refresh` - Refresh token
- `POST /api/auth/reset-password` - Password reset

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product details
- `POST /api/products` - Create product (Admin)
- `PATCH /api/products/:id` - Update product (Admin)
- `DELETE /api/products/:id` - Delete product (Admin)

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders` - Get user orders
- `GET /api/orders/:id` - Get order details
- `PATCH /api/orders/:id` - Update order status (Admin)

### Cart
- `GET /api/cart` - Get user cart
- `POST /api/cart` - Add to cart
- `PATCH /api/cart/:id` - Update cart item
- `DELETE /api/cart/:id` - Remove from cart

### Wishlist
- `GET /api/wishlist` - Get wishlist
- `POST /api/wishlist` - Add to wishlist
- `DELETE /api/wishlist/:id` - Remove from wishlist

---

## 🧪 Testing

### Manual Testing
1. **User Flow:** Signup → Browse → Add to Cart → Checkout → Order
2. **Admin Flow:** Login as Admin → Add Product → Manage Orders
3. **Edge Cases:** Empty cart, invalid inputs, network errors

### Using Postman
- Import API collection from `backend/` folder
- Set environment variables
- Test all endpoints

---

## 🚀 Deployment

### Frontend Deployment (Vercel/Netlify)
```bash
npm run build
# Deploy the 'build' folder
```

### Backend Deployment (Heroku/Railway)
```bash
# Add Procfile
# Configure environment variables
# Push to deployment platform
```

### Database (MongoDB Atlas)
1. Create MongoDB Atlas account
2. Create a cluster
3. Get connection string
4. Update `MONGO_URI` in backend `.env`

---

## 📈 Performance Optimization

- ✅ Code splitting with React lazy loading
- ✅ Image optimization with next-gen formats
- ✅ Caching strategies
- ✅ CDN integration ready
- ✅ API response compression
- ✅ Minified bundles
- ✅ Lazy loading routes

---

## 🤝 Contributing

Contributions are welcome! Here's how to get started:

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/amazing-feature`)
3. **Commit** your changes (`git commit -m 'Add amazing feature'`)
4. **Push** to the branch (`git push origin feature/amazing-feature`)
5. **Open** a Pull Request

### Guidelines
- Follow the existing code structure
- Add comments for complex logic
- Test your changes thoroughly
- Update documentation as needed

---

## 📝 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

---

## 🐛 Troubleshooting

### Common Issues

**1. MongoDB Connection Error**
```bash
# Make sure MongoDB is running
mongod

# Or update connection string for MongoDB Atlas
MONGO_URI="mongodb+srv://username:password@cluster.mongodb.net/dbname"
```

**2. Port Already in Use**
```bash
# Change port in backend .env or kill process
# For Windows:
netstat -ano | findstr :8000
taskkill /PID <PID> /F

# For Mac/Linux:
lsof -ti:8000 | xargs kill -9
```

**3. Email Not Sending**
- Enable 2FA on Gmail account
- Generate App-Specific Password
- Update credentials in `.env`

**4. CORS Errors**
- Ensure `ORIGIN` in backend `.env` matches frontend URL
- Check frontend API base URL

**5. Redux DevTools Not Working**
- Install Redux DevTools Extension
- It's already configured in store.js

---

## 📚 Documentation

- 📖 [React Documentation](https://react.dev)
- 📖 [Node.js Documentation](https://nodejs.org/docs)
- 📖 [MongoDB Documentation](https://docs.mongodb.com)
- 📖 [Material-UI Documentation](https://mui.com/material-ui)
- 📖 [Redux Toolkit Documentation](https://redux-toolkit.js.org)
- 📖 [Express Documentation](https://expressjs.com)

---

## 💡 Future Enhancements

- 🔄 Real-time notifications with WebSockets
- 📊 Advanced analytics dashboard
- 🎁 Coupon and discount system
- 📧 Email marketing integration
- 📱 Mobile app (React Native)
- 💳 Multiple payment gateways
- 🌍 Multi-language support
- 🔍 Advanced search with Elasticsearch
- 🤖 AI-powered recommendations
- 📦 Inventory management system

---

## 📞 Contact & Support

### Developer Information

**👨‍💻 Nadeem Ahmad**

- 🐙 GitHub: [@NadeemAhmad3](https://github.com/NadeemAhmad3)
- 💼 LinkedIn: [nadeem-ahmad3](https://linkedin.com/in/nadeem-ahmad3)
- 📧 Email: [Contact via GitHub](https://github.com/NadeemAhmad3)

### Support

- 🐛 **Report Bugs:** [GitHub Issues](https://github.com/NadeemAhmad3/mern-ecommerce/issues)
- 💬 **Discussions:** [GitHub Discussions](https://github.com/NadeemAhmad3/mern-ecommerce/discussions)
- ⭐ **Show Support:** Star this repository!

---

## 🙏 Acknowledgments

- Thanks to the MERN community
- Material-UI team for amazing components
- Redux team for state management
- All contributors and users

---

## 📊 Project Statistics

- ⭐ Stars: [Check on GitHub](https://github.com/NadeemAhmad3/mern-ecommerce)
- 🍴 Forks: [Check on GitHub](https://github.com/NadeemAhmad3/mern-ecommerce)
- 👁️ Watchers: [Check on GitHub](https://github.com/NadeemAhmad3/mern-ecommerce)
- 📝 Issues: Open to contributions

---

<div align="center">

### ⭐ If you found this project helpful, please give it a star! It helps others discover it.

**Made with ❤️ by [Nadeem Ahmad](https://github.com/NadeemAhmad3)**

[⬆ back to top](#-mern-e-commerce-platform)

</div>
