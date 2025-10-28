# 🛒 Vibe Commerce - E-Commerce Shopping Cart

A modern, full-stack e-commerce shopping cart application built with React, Node.js, Express, and MongoDB. Features a sleek Uber-inspired black and white design with real-time cart updates and smooth animations.

![Tech Stack](https://img.shields.io/badge/React-19.2.0-blue)
![Node.js](https://img.shields.io/badge/Node.js-Express-green)
![MongoDB](https://img.shields.io/badge/Database-MongoDB-brightgreen)
![Tailwind CSS](https://img.shields.io/badge/Styling-Tailwind%20CSS-38B2AC)

## ✨ Features

### Core Functionality
- 📦 **Product Catalog** - Browse 24+ tech products with images and descriptions
- 🛒 **Shopping Cart** - Add, remove, and update item quantities
- ➕➖ **Quantity Controls** - Inline +/- buttons on product cards
- 💰 **Real-time Totals** - Automatic price calculations
- 📋 **Checkout Flow** - Simple form with order confirmation
- 🧾 **Receipt Modal** - Detailed order summary with timestamp

### User Experience
- 🎨 **Uber-Styled Design** - Clean black & white minimalist interface
- 📱 **Fully Responsive** - Works seamlessly on mobile, tablet, and desktop
- ⚡ **Real-time Updates** - Cart badge and quantities update instantly
- 🔄 **Loading States** - Smooth spinners and transitions
- 🎯 **Empty States** - Helpful messaging when cart is empty
- ✨ **Smooth Animations** - Hover effects and transitions throughout

### Technical Features
- 🗄️ **MongoDB Persistence** - Cart data persists across sessions
- 🔒 **Error Handling** - Comprehensive try-catch blocks and validation
- 🧹 **Data Cleanup** - Automatic removal of orphaned cart items
- 🎭 **Guest Cart System** - No authentication required
- 🚀 **RESTful API** - Clean, organized API endpoints

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MongoDB Atlas account or local MongoDB instance
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd "Nexora Assignment"
   ```

2. **Set up environment variables**
   
   Create a `.env` file in the root directory:
   ```env
   MONGO_URL=your_mongodb_connection_string
   PORT=5000
   ```

3. **Install backend dependencies**
   ```bash
   cd backend
   npm install
   ```

4. **Install frontend dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

5. **Seed the database**
   ```bash
   cd ../backend
   node seed.js
   ```

6. **Start the backend server**
   ```bash
   npm run dev
   ```
   Backend will run on `http://localhost:5000`

7. **Start the frontend (in a new terminal)**
   ```bash
   cd frontend
   npm start
   ```
   Frontend will run on `http://localhost:3000`

## 📁 Project Structure

```
Nexora Assignment/
├── backend/
│   ├── config/
│   │   └── db.js                 # MongoDB connection
│   ├── controllers/
│   │   ├── Cart.js               # Cart business logic
│   │   ├── Order.js              # Order/checkout logic
│   │   └── Product.js            # Product logic
│   ├── models/
│   │   ├── Cart.js               # Cart schema
│   │   ├── Order.js              # Order schema
│   │   └── Product.js            # Product schema
│   ├── routes/
│   │   ├── Cart.js               # Cart API routes
│   │   ├── Order.js              # Order API routes
│   │   └── Product.js            # Product API routes
│   ├── seed.js                   # Database seeding script
│   ├── clearCart.js              # Cart cleanup utility
│   ├── server.js                 # Express server entry point
│   └── package.json
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── api/
│   │   │   └── api.js            # Axios API client
│   │   ├── components/
│   │   │   ├── CartItem.jsx      # Individual cart item
│   │   │   ├── ProductCard.jsx   # Product card with quantity controls
│   │   │   └── ReceiptModal.jsx  # Order confirmation modal
│   │   ├── pages/
│   │   │   ├── Cart.jsx          # Shopping cart page
│   │   │   ├── Checkout.jsx      # Checkout form page
│   │   │   └── Products.jsx      # Product listing page
│   │   ├── App.jsx               # Main app component with routing
│   │   ├── index.css             # Tailwind + custom styles
│   │   └── index.js              # React entry point
│   ├── tailwind.config.js        # Tailwind configuration
│   ├── postcss.config.js         # PostCSS configuration
│   └── package.json
│
├── .env                          # Environment variables (not in repo)
├── .gitignore                    # Git ignore rules
└── README.md                     # This file
```

## 🔌 API Endpoints

### Products
- `GET /api/products` - Get all products

### Cart
- `GET /api/cart` - Get current cart with items and total
- `POST /api/cart` - Add item to cart
  ```json
  { "productId": "string", "quantity": number }
  ```
- `PUT /api/cart` - Update item quantity
  ```json
  { "productId": "string", "quantity": number }
  ```
- `DELETE /api/cart/:id` - Remove item from cart

### Checkout
- `POST /api/checkout` - Create order and get receipt
  ```json
  { "name": "string", "email": "string" }
  ```

## 🛠️ Tech Stack

### Frontend
- **React 19.2.0** - UI library
- **React Router DOM 7.9.4** - Client-side routing
- **Axios 1.13.0** - HTTP client
- **Tailwind CSS 3.4.1** - Utility-first CSS framework
- **Lucide React** - Icon library

### Backend
- **Node.js** - Runtime environment
- **Express 5.1.0** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose 8.19.2** - MongoDB ODM
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variable management

## 🎨 Design System

The application features an Uber-inspired design with:
- **Color Palette**: Black (#000000) and White (#FFFFFF) with gray accents
- **Typography**: System font stack for optimal performance
- **Components**: Custom Tailwind classes for buttons, cards, inputs
- **Animations**: Smooth transitions and hover effects
- **Responsive**: Mobile-first approach with breakpoints

## 📝 Scripts

### Backend
```bash
npm start          # Start production server
npm run dev        # Start development server with nodemon
node seed.js       # Seed database with products
node clearCart.js  # Clear all cart data
```

### Frontend
```bash
npm start          # Start development server
npm run build      # Create production build
npm test           # Run tests
```

## 🧪 Testing the Application

1. **Browse Products** - Visit `http://localhost:3000`
2. **Add to Cart** - Click "Add to Cart" on any product
3. **Adjust Quantities** - Use +/- buttons on product cards
4. **View Cart** - Click "View Cart" button (shows item count badge)
5. **Remove Items** - Click X button on cart items
6. **Checkout** - Fill in name and email, submit
7. **View Receipt** - See order confirmation with details

## 🐛 Troubleshooting

### Backend won't start
- Check MongoDB connection string in `.env`
- Ensure MongoDB is running
- Verify port 5000 is not in use

### Frontend styles not loading
- Delete `node_modules` and reinstall: `npm install`
- Clear browser cache (Ctrl+Shift+R)
- Check Tailwind config files exist

### Cart shows null products
- Run `node clearCart.js` to clear old data
- Run `node seed.js` to reseed products
- Restart backend server

## 🚀 Deployment

### Backend
- Deploy to Heroku, Railway, or Render
- Set environment variables in hosting platform
- Ensure MongoDB Atlas is accessible

### Frontend
- Build: `npm run build`
- Deploy to Netlify, Vercel, or GitHub Pages
- Update API base URL in `frontend/src/api/api.js`

## 📄 License

This project is created for Vibe Commerce screening assignment.

## 👨‍💻 Author

Created as part of the Vibe Commerce Full Stack Coding Assignment.

## 🙏 Acknowledgments

- Product images from Unsplash
- Design inspiration from Uber
- Icons from Lucide React

---

**Note**: This is a mock e-commerce application for demonstration purposes. No real payments are processed.
