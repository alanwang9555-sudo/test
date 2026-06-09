# Hungriest Chicken Cutlet - E-Commerce Platform

A modern, full-stack e-commerce platform for ordering delicious fried chicken cutlets online.

## Features

- 🍗 **Menu Display**: Browse our delicious chicken cutlet options
- 💰 **Dynamic Pricing**: Real-time menu and pricing management
- 🛒 **Shopping Cart**: Add/remove items with live total calculations
- 💳 **Secure Checkout**: Stripe payment integration
- 📦 **Order Management**: Track your orders in real-time
- 👨‍💼 **Admin Dashboard**: Manage menu items, orders, and inventory
- 📱 **Responsive Design**: Works seamlessly on mobile, tablet, and desktop

## Tech Stack

### Frontend
- **React 18** with Next.js 14
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **Redux Toolkit** for state management
- **Axios** for API calls

### Backend
- **Node.js** with Express.js
- **MongoDB** for data persistence
- **JWT** for authentication
- **Stripe API** for payments
- **Multer** for file uploads (menu images)

## Project Structure

```
.
├── frontend/              # Next.js React application
│   ├── app/              # App router pages
│   ├── components/       # Reusable components
│   ├── store/            # Redux store
│   ├── lib/              # Utilities and API calls
│   └── public/           # Static assets
├── backend/              # Express.js server
│   ├── routes/           # API routes
│   ├── controllers/      # Route controllers
│   ├── models/           # MongoDB schemas
│   ├── middleware/       # Custom middleware
│   └── config/           # Configuration files
└── docker-compose.yml    # Docker setup for MongoDB
```

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn
- MongoDB (local or Atlas)
- Stripe account

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   # Frontend
   cd frontend && npm install
   
   # Backend
   cd backend && npm install
   ```

3. Set up environment variables

4. Run the development servers:
   ```bash
   # Frontend (http://localhost:3000)
   npm run dev
   
   # Backend (http://localhost:5000)
   npm run dev
   ```

## API Documentation

### Menu Endpoints
- `GET /api/menu` - Get all menu items
- `POST /api/menu` - Create menu item (admin)
- `PUT /api/menu/:id` - Update menu item (admin)
- `DELETE /api/menu/:id` - Delete menu item (admin)

### Order Endpoints
- `POST /api/orders` - Create new order
- `GET /api/orders/:id` - Get order details
- `GET /api/orders` - Get user orders
- `PUT /api/orders/:id` - Update order status (admin)

### Payment Endpoints
- `POST /api/payment/intent` - Create Stripe payment intent
- `POST /api/payment/confirm` - Confirm payment

## License

MIT
