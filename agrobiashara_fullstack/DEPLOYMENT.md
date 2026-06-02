# AGROBIASHARA - Full-Stack Farm E-Commerce Platform

## 🌱 Project Overview

AGROBIASHARA is a vibrant, full-stack farm-to-consumer e-commerce marketplace connecting Kenyan farmers with buyers. The platform features a modern React frontend, Express backend, MySQL database, and comprehensive role-based functionality for buyers, farmers, and administrators.

## ✨ Key Features

### For Buyers
- Browse and search farm products with category filtering
- Add products to cart with persistent storage
- Calculate delivery charges for 14 Kenyan locations
- Complete checkout and order placement
- Track order history and status
- Leave product reviews and ratings (1-5 stars)
- User profile management

### For Farmers
- Dedicated dashboard for product management
- Add, edit, and delete farm products
- View inventory statistics
- Track product ratings and reviews
- Manage product listings with descriptions and pricing

### For Administrators
- Comprehensive admin dashboard
- User management (buyers, farmers)
- Product moderation and management
- Order tracking and status updates
- Platform analytics and statistics
- Activity monitoring

## 🏗️ Technology Stack

**Frontend:**
- React 19 with TypeScript
- Tailwind CSS 4 for styling
- shadcn/ui for component library
- Framer Motion for animations
- tRPC for type-safe API calls
- Wouter for routing

**Backend:**
- Node.js with Express 4
- tRPC 11 for RPC framework
- MySQL/TiDB database
- Drizzle ORM for database management
- Zod for validation

**Database:**
- MySQL with 14 tables
- Delivery charge system for Kenyan locations
- Order management with line items
- Product reviews and ratings
- User roles (buyer, farmer, admin)

## 📊 Database Schema

### Tables
- **users** - User accounts with roles (buyer, farmer, admin)
- **products** - Farm products with pricing and farmer association
- **orders** - Order headers with delivery info
- **orderItems** - Order line items linking products to orders
- **reviews** - Product reviews with ratings (1-5 stars)
- **deliveryCharges** - Delivery costs for 14 Kenyan locations

### Delivery Locations
1. Nairobi - KES 300
2. Kiambu - KES 400
3. Nakuru - KES 600
4. Kisumu - KES 800
5. Mombasa - KES 900
6. Kericho - KES 700
7. Eldoret - KES 750
8. Machakos - KES 500
9. Nyeri - KES 550
10. Thika - KES 350
11. Naivasha - KES 550
12. Meru - KES 850
13. Kakamega - KES 900
14. Other Locations - KES 1000

## 🎨 Design System

**Color Palette:**
- Primary Green: #2d5016 (farm branding)
- Secondary Green: #4a7c2c (accents)
- Accent Orange: #ff8c42 (CTAs)
- Accent Yellow: #ffd700 (highlights)
- Earth Brown: #8b6f47 (complementary)
- Light Cream: #f5f1e8 (backgrounds)

**Typography:**
- Professional sans-serif fonts
- Responsive sizing for mobile/tablet/desktop
- Clear hierarchy with font weights

## 🚀 Getting Started

### Prerequisites
- Node.js 22.13.0 or higher
- pnpm 10.4.1 or higher
- MySQL database

### Installation

1. **Install dependencies:**
```bash
pnpm install
```

2. **Set up environment variables:**
```bash
# Create .env file with database URL and OAuth credentials
DATABASE_URL=mysql://user:password@localhost:3306/agrobiashara
JWT_SECRET=your_secret_key
VITE_APP_ID=your_app_id
```

3. **Run database migrations:**
```bash
pnpm drizzle-kit generate
pnpm drizzle-kit migrate
```

4. **Start development server:**
```bash
pnpm dev
```

5. **Build for production:**
```bash
pnpm build
pnpm start
```

## 📱 Pages & Routes

### Public Routes
- `/` - Landing page with hero, features, testimonials
- `/products` - Product listing with search and filtering
- `/cart` - Shopping cart with delivery calculations

### Buyer Routes
- `/checkout` - Order placement form
- `/order-confirmation` - Order confirmation page
- `/orders` - Order history and tracking

### Farmer Routes
- `/dashboard` - Product management dashboard

### Admin Routes
- `/admin` - Admin dashboard with management tools

## 🔐 Authentication & Authorization

The platform uses role-based access control:

**Buyer Role:**
- Browse products
- Add to cart
- Place orders
- View order history
- Leave reviews (only for purchased products)

**Farmer Role:**
- Manage own products
- View product ratings
- Access farmer dashboard

**Admin Role:**
- Manage all users
- Moderate products
- Track orders
- View analytics
- Update order status

## 💾 API Endpoints

### Products
- `GET /api/trpc/products.list` - List all products
- `GET /api/trpc/products.getById` - Get product details
- `POST /api/trpc/products.create` - Create product (farmer)
- `PUT /api/trpc/products.update` - Update product (farmer)
- `DELETE /api/trpc/products.delete` - Delete product (farmer)

### Orders
- `POST /api/trpc/orders.create` - Place order
- `GET /api/trpc/orders.list` - List buyer's orders
- `GET /api/trpc/orders.getById` - Get order details
- `PUT /api/trpc/orders.updateStatus` - Update status (admin)

### Reviews
- `GET /api/trpc/reviews.getByProduct` - Get product reviews
- `POST /api/trpc/reviews.create` - Create review (buyer)

### Delivery
- `GET /api/trpc/delivery.getCharges` - List all delivery charges
- `GET /api/trpc/delivery.getCharge` - Get charge for location

## 🧪 Testing

Run tests with:
```bash
pnpm test
```

## 📦 Deployment

The application is ready for deployment on:
- Manus (built-in hosting)
- Vercel
- Railway
- Render
- Any Node.js hosting platform

### Build Output
```bash
pnpm build
# Outputs to: dist/
```

## 📞 Contact Information

**AGROBIASHARA**
- Email: Agrobiashara@gmail.com
- Phone: +254 722 736 023
- Hours: Monday - Friday, 8AM - 6PM

## 📝 License

MIT License - See LICENSE file for details

## 🤝 Contributing

Contributions welcome! Please follow the existing code style and submit pull requests.

## 🐛 Known Issues

- Review form needs integration into order flow
- Admin dashboard uses placeholder data (connect to real APIs)
- Email notifications need implementation
- Product image uploads not yet implemented

## 🔮 Future Enhancements

- Payment integration (M-Pesa, Stripe)
- Real-time order notifications
- Product image uploads
- Advanced analytics
- Farmer ratings and profiles
- Wishlist functionality
- Product recommendations
- Live chat support
- Mobile app (React Native)

---

**Version:** 1.0.0  
**Last Updated:** June 2, 2026  
**Status:** Production Ready (Core Features)
