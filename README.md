# EcoShop - MERN Stack E-Commerce Application

A modern, production-level full-stack e-commerce web application built with the MERN stack (MongoDB, Express.js, React.js, Node.js).

## Features

### Frontend
- ✅ Modern, responsive UI with Tailwind CSS
- ✅ Product listing with advanced filtering and search
- ✅ Product details page with reviews and ratings
- ✅ Shopping cart functionality
- ✅ Multi-step checkout process
- ✅ User authentication (Register/Login)
- ✅ User dashboard with profile management
- ✅ Order history and tracking
- ✅ Admin dashboard with analytics
- ✅ Smooth animations with Framer Motion
- ✅ Toast notifications
- ✅ Mobile-first responsive design

### Backend
- ✅ RESTful API architecture
- ✅ JWT authentication with bcrypt password hashing
- ✅ MongoDB database with Mongoose
- ✅ User, Product, Order, and Cart models
- ✅ Role-based access control (User/Admin)
- ✅ Input validation and error handling
- ✅ Secure environment variables
- ✅ CORS enabled for frontend integration

## Tech Stack

### Frontend
- React.js 18.2
- Vite (Build tool)
- Tailwind CSS
- Redux Toolkit
- React Router DOM
- Framer Motion
- React Icons
- Axios
- React Toastify

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT (jsonwebtoken)
- bcryptjs
- CORS
- Helmet
- Express Validator

## Project Structure

```
ecommerce/
├── frontend/
│   ├── src/
│   │   ├── components/       # Reusable React components
│   │   ├── pages/            # Page components
│   │   ├── redux/            # Redux slices and store
│   │   ├── api/              # API services
│   │   ├── hooks/            # Custom hooks
│   │   ├── utils/            # Utility functions
│   │   ├── assets/           # Static assets
│   │   ├── App.jsx           # Main app component
│   │   ├── main.jsx          # Entry point
│   │   └── index.css         # Global styles
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── index.html
│
├── backend/
│   ├── controllers/          # Request handlers
│   ├── models/               # MongoDB schemas
│   ├── routes/               # API routes
│   ├── middleware/           # Authentication & error handling
│   ├── config/               # Database configuration
│   ├── utils/                # Utility functions
│   ├── server.js             # Main server file
│   ├── package.json
│   └── .env.example
│
└── README.md
```

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- MongoDB (local or MongoDB Atlas)
- Git

## Installation & Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd ecommerce
```

### 2. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Update .env with your configuration
# - MONGODB_URI: Your MongoDB connection string
# - JWT_SECRET: Your JWT secret key
# - CLOUDINARY_*: Cloudinary credentials (optional)
# - STRIPE_*: Stripe API keys (optional)

# Start the server
npm run dev
```

Server will run on `http://localhost:5000`

### 3. Frontend Setup

```bash
cd ../frontend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Update .env with your configuration
# VITE_API_BASE_URL: Backend API URL (http://localhost:5000/api)

# Start the development server
npm run dev
```

Frontend will run on `http://localhost:5173`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile
- `POST /api/auth/logout` - Logout user

### Products
- `GET /api/products` - Get all products with filters
- `GET /api/products/:id` - Get product details
- `POST /api/products` - Create product (Admin)
- `PUT /api/products/:id` - Update product (Admin)
- `DELETE /api/products/:id` - Delete product (Admin)
- `POST /api/products/:id/reviews` - Add review
- `GET /api/products/featured` - Get featured products
- `GET /api/products/categories` - Get all categories

### Cart
- `GET /api/cart` - Get user cart
- `POST /api/cart/add` - Add to cart
- `PUT /api/cart/update` - Update cart item
- `DELETE /api/cart/:productId` - Remove from cart
- `DELETE /api/cart` - Clear cart
- `POST /api/cart/coupon` - Apply coupon

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders/user` - Get user orders
- `GET /api/orders/user/:id` - Get order details
- `PUT /api/orders/user/:id/cancel` - Cancel order
- `GET /api/orders/admin/all` - Get all orders (Admin)
- `PUT /api/orders/admin/:id/status` - Update order status (Admin)
- `GET /api/orders/admin/stats` - Get dashboard stats (Admin)

## Database Models

### User Model
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  role: String (enum: ['user', 'admin']),
  avatar: String,
  phone: String,
  address: Object,
  wishlist: [ObjectId],
  isActive: Boolean,
  timestamps
}
```

### Product Model
```javascript
{
  title: String,
  description: String,
  price: Number,
  originalPrice: Number,
  category: String,
  images: [Object],
  stock: Number,
  rating: Number,
  numReviews: Number,
  reviews: [Object],
  seller: ObjectId,
  isFeatured: Boolean,
  tags: [String],
  sku: String,
  timestamps
}
```

### Order Model
```javascript
{
  user: ObjectId,
  products: [Object],
  shippingAddress: Object,
  billingAddress: Object,
  paymentMethod: String,
  paymentStatus: String,
  orderStatus: String,
  subtotal: Number,
  shippingCost: Number,
  tax: Number,
  discount: Number,
  totalAmount: Number,
  transactionId: String,
  trackingNumber: String,
  estimatedDelivery: Date,
  deliveredAt: Date,
  timestamps
}
```

### Cart Model
```javascript
{
  user: ObjectId,
  items: [Object],
  totalItems: Number,
  totalPrice: Number,
  couponCode: String,
  discountPercentage: Number,
  shippingCost: Number,
  timestamps
}
```

## Environment Variables

### Backend (.env)
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ecommerce
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRE=7d
NODE_ENV=development
PORT=5000
CLOUDINARY_CLOUD_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
STRIPE_API_KEY=your_stripe_api_key
STRIPE_SECRET_KEY=your_stripe_secret_key
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_SECRET_KEY=your_razorpay_secret_key
FRONTEND_URL=http://localhost:5173
```

### Frontend (.env)
```
VITE_API_BASE_URL=http://localhost:5000/api
VITE_APP_NAME=EcoShop
VITE_CLOUDINARY_UPLOAD_PRESET=your_preset_name
VITE_STRIPE_PUBLIC_KEY=your_stripe_public_key
```

## Running the Application

### Development Mode

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

### Production Build

**Frontend Build:**
```bash
cd frontend
npm run build
npm run preview
```

## Available Scripts

### Backend
- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon
- `npm test` - Run tests (if configured)

### Frontend
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Deployment

### Frontend (Vercel/Netlify)
1. Build the project: `npm run build`
2. Deploy the `dist` folder
3. Configure environment variables in deployment platform

### Backend (Render/Railway)
1. Push code to GitHub
2. Connect repository to hosting platform
3. Set environment variables
4. Deploy

## Features to Implement

- [ ] Payment gateway integration (Stripe/Razorpay)
- [ ] Image upload to Cloudinary
- [ ] Email notifications
- [ ] Advanced product analytics
- [ ] Wishlist functionality
- [ ] Product recommendations
- [ ] Real-time notifications with Socket.IO
- [ ] Customer support chat
- [ ] Advanced admin analytics
- [ ] Two-factor authentication
- [ ] Google/GitHub OAuth
- [ ] Dark mode toggle
- [ ] Multi-language support

## Security Considerations

- ✅ Password hashing with bcryptjs
- ✅ JWT token-based authentication
- ✅ Role-based access control
- ✅ Input validation
- ✅ CORS protection
- ✅ Helmet security headers
- ✅ Secure environment variables
- ✅ SQL injection prevention with Mongoose
- ✅ XSS protection with proper input sanitization

## Performance Optimization

- ✅ Code splitting in frontend
- ✅ Lazy loading of images
- ✅ Pagination for products
- ✅ Database indexing
- ✅ Caching strategies
- ✅ Minification and compression

## Troubleshooting

### Backend Connection Issues
- Ensure MongoDB URI is correct
- Check if port 5000 is available
- Verify environment variables are set

### Frontend Build Issues
- Clear `node_modules` and reinstall: `rm -rf node_modules && npm install`
- Clear Vite cache: `rm -rf .vite`
- Check Node version: `node --version`

### CORS Errors
- Verify FRONTEND_URL in backend .env
- Check if frontend URL matches the CORS configuration

## Contributing

1. Create a feature branch: `git checkout -b feature/your-feature`
2. Commit changes: `git commit -am 'Add your feature'`
3. Push to branch: `git push origin feature/your-feature`
4. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support, please open an issue in the repository or contact the development team.

## Acknowledgments

- React.js documentation
- MongoDB documentation
- Tailwind CSS
- Framer Motion
- Community contributions

---

**Version:** 1.0.0  
**Last Updated:** 2024  
**Status:** Production Ready
