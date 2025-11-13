# Bvado E-commerce Platform

A modern, region-aware e-commerce platform built with Next.js 16, MongoDB, and Stripe. Supports separate US/CA and EU/UK regions with regional compliance (GDPR/CCPA), separate payment processing, and dropshipping integration.

## 🏗️ Architecture

### Geographic Split Strategy
- **Single Next.js App** with dynamic routing via middleware
- Automatic geo-detection based on user location
- Manual region override via region switcher
- Separate Stripe accounts per region (USD/CAD for US, EUR/GBP for EU)

### Tech Stack
- **Framework**: Next.js 16 (App Router)
- **Database**: MongoDB with Mongoose
- **Payments**: Stripe (separate accounts per region)
- **Styling**: Tailwind CSS 4
- **TypeScript**: Full type safety
- **Analytics**: Google Analytics 4 + Matomo (self-hosted)

## 📁 Project Structure

```
├── app/
│   ├── (region)/          # Regional routes (US/EU)
│   │   ├── us/            # US/CA region pages
│   │   └── eu/            # EU/UK region pages
│   ├── admin/             # Admin dashboard
│   ├── api/               # API routes
│   │   ├── us/checkout/   # US Stripe checkout
│   │   ├── eu/checkout/   # EU Stripe checkout
│   │   └── webhook/       # Stripe webhooks
│   ├── middleware.ts      # Geo-detection & routing
│   └── layout.tsx         # Root layout
├── components/
│   ├── layout/            # Header, Footer, BannerSlider
│   ├── product/          # ProductCard, ProductFilters
│   └── region/           # RegionBanner, RegionSwitcher
├── lib/
│   ├── db.ts             # MongoDB connection
│   ├── models/           # Mongoose schemas
│   ├── data/             # Data access layer
│   ├── integrations/     # Stripe, Dropship, Analytics
│   └── compliance.ts     # GDPR/CCPA utilities
└── config/
    └── constants.ts      # Regional constants
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- MongoDB instance (local or Atlas)
- Stripe accounts (US and EU)
- MinIO (S3-compatible object storage) + imgproxy (for image processing)

### Installation

1. **Clone and install dependencies:**
```bash
npm install
```

2. **Set up environment variables:**
Copy `.env.example` to `.env.local` and fill in your credentials:
```bash
cp .env.example .env.local
```

Required environment variables:
- `MONGODB_URI` - MongoDB connection string
- `STRIPE_SECRET_KEY_US` - Stripe US account secret key
- `STRIPE_SECRET_KEY_EU` - Stripe EU account secret key
- `STRIPE_WEBHOOK_SECRET_US` - Stripe US webhook secret
- `STRIPE_WEBHOOK_SECRET_EU` - Stripe EU webhook secret
- `NEXT_PUBLIC_IMGPROXY_URL` - imgproxy server URL
- `NEXT_PUBLIC_MINIO_ENDPOINT` - MinIO endpoint URL
- `NEXT_PUBLIC_MINIO_BUCKET` - MinIO bucket name
- `MINIO_ACCESS_KEY` - MinIO access key
- `MINIO_SECRET_KEY` - MinIO secret key

3. **Run the development server:**
```bash
npm run dev
```

4. **Open [http://localhost:3000](http://localhost:3000)**

The middleware will automatically detect your location and route you to `/us` or `/eu`.

## 🗄️ Database Schema

### Collections

- **users** - Global user accounts with regional compliance data
- **products** - Product catalog with embedded regional pricing/stock
- **orders_us** - US/CA orders (separate collection for compliance)
- **orders_eu** - EU/UK orders (separate collection for GDPR)

### Key Features

- **Regional Data Embedding**: Products store regional pricing/stock as embedded documents for fast reads
- **Order Isolation**: Separate collections ensure GDPR compliance and tax auditing
- **Indexes**: Optimized for regional queries and text search

## 🔧 Key Features

### Regional Routing
- Automatic geo-detection via Next.js middleware
- Cookie-based region preference
- Manual region switching
- Region-aware API routes

### Payment Processing
- Separate Stripe accounts per region
- Regional currency support (USD/CAD/EUR/GBP)
- Secure checkout sessions
- Webhook handling for order fulfillment

### Compliance
- **GDPR**: Explicit consent for EU/UK users
- **CCPA**: Opt-out model for US users
- Cookie consent management
- Data deletion requests

### Admin Dashboard
- Regional order management
- Product catalog management
- Analytics dashboard
- Order fulfillment tracking

## 📝 API Routes

### Checkout
- `POST /api/us/checkout` - Create Stripe checkout session (US)
- `POST /api/eu/checkout` - Create Stripe checkout session (EU)

### Webhooks
- `POST /api/webhook` - Handle Stripe webhooks (both regions)

## 🔐 Security & Compliance

### GDPR (EU/UK)
- Explicit consent required for analytics/marketing
- Right to access/delete personal data
- Privacy policy links
- Data minimization practices

### CCPA (US/CA)
- Opt-out model for data sharing
- Right to know what data is collected
- Right to delete personal information

## 🚢 Dropshipping Integration

The platform includes a dropshipping integration module (`lib/integrations/dropship.ts`) that can be connected to:
- Spocket
- Printful
- Custom suppliers

Orders are automatically forwarded to dropshipping partners upon successful payment.

## 📊 Analytics

Supports both Google Analytics 4 and Matomo (self-hosted) with:
- Regional tracking
- Consent-aware initialization
- E-commerce event tracking
- Custom dimension support

## 🛠️ Development

### Adding a New Product

Products are managed through the admin dashboard at `/admin/products`. Products must include regional data for both US and EU regions.

### Testing Regional Routing

1. Use a VPN to test different regions
2. Manually switch regions using the region switcher
3. Clear cookies to reset region detection

### Webhook Testing

Use Stripe CLI to forward webhooks locally:
```bash
stripe listen --forward-to localhost:3000/api/webhook
```

## 📦 Deployment

### Vercel (Recommended)
1. Push to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

The middleware will automatically use Vercel's geo-detection headers.

### Other Platforms
Ensure your platform provides geo-location headers or implement custom detection in `middleware.ts`.

## 🔄 Next Steps

- [ ] Implement shopping cart functionality
- [ ] Add user authentication (NextAuth.js)
- [ ] Complete dropshipping API integration
- [ ] Add shipping rate calculation
- [ ] Implement order tracking
- [ ] Add email notifications
- [ ] Complete admin product CRUD
- [ ] Add image upload to MinIO
- [ ] Implement search functionality
- [ ] Add product filtering/sorting

## 📄 License

Private - All rights reserved

## 🤝 Support

For issues or questions, contact: support@bvado.com
