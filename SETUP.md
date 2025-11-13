# Bvado Setup Guide

## Quick Start

### 1. Environment Setup

Create a `.env.local` file in the root directory with the following variables:

```env
# MongoDB Connection
MONGODB_URI=mongodb://localhost:27017/bvado
# Or use MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/bvado

# Stripe US Account
STRIPE_SECRET_KEY_US=sk_test_...
STRIPE_WEBHOOK_SECRET_US=whsec_...

# Stripe EU Account  
STRIPE_SECRET_KEY_EU=sk_test_...
STRIPE_WEBHOOK_SECRET_EU=whsec_...

# imgproxy + MinIO (for product images)
NEXT_PUBLIC_IMGPROXY_URL=http://localhost:8080
NEXT_PUBLIC_MINIO_ENDPOINT=http://localhost:9000
NEXT_PUBLIC_MINIO_BUCKET=bvado
MINIO_ACCESS_KEY=your-minio-access-key
MINIO_SECRET_KEY=your-minio-secret-key

# Analytics (Optional)
NEXT_PUBLIC_GA4_MEASUREMENT_ID=G-XXXXXXXXXX
NEXT_PUBLIC_MATOMO_URL=https://your-matomo-instance.com
NEXT_PUBLIC_MATOMO_SITE_ID=1

# App URL (for webhooks)
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Run Development Server

```bash
npm run dev
```

Visit `http://localhost:3000` - you'll be automatically routed to `/us` or `/eu` based on your location.

## Stripe Setup

### Creating Stripe Accounts

1. **US Account**: Create a Stripe account for US/Canada
   - Go to https://dashboard.stripe.com/register
   - Complete account setup
   - Get your API keys from Dashboard → Developers → API keys
   - Add `STRIPE_SECRET_KEY_US` to `.env.local`

2. **EU Account**: Create a separate Stripe account for EU/UK
   - Repeat the process above
   - Add `STRIPE_SECRET_KEY_EU` to `.env.local`

### Webhook Configuration

For local development, use Stripe CLI:

```bash
# Install Stripe CLI: https://stripe.com/docs/stripe-cli
stripe login

# Forward US webhooks
stripe listen --forward-to localhost:3000/api/webhook --events checkout.session.completed,charge.refunded

# Forward EU webhooks (in a separate terminal)
stripe listen --forward-to localhost:3000/api/webhook --events checkout.session.completed,charge.refunded
```

The webhook secret will be displayed in the terminal - add it to `.env.local`.

For production, configure webhooks in Stripe Dashboard:
- Webhook URL: `https://yourdomain.com/api/webhook`
- Events: `checkout.session.completed`, `charge.refunded`
- Add header `x-bvado-region: us` or `x-bvado-region: eu` to identify the region

## MongoDB Setup

### Local MongoDB

1. Install MongoDB: https://www.mongodb.com/try/download/community
2. Start MongoDB service
3. Update `MONGODB_URI` in `.env.local`

### MongoDB Atlas (Cloud)

1. Create account at https://www.mongodb.com/cloud/atlas
2. Create a cluster
3. Get connection string
4. Update `MONGODB_URI` in `.env.local`

The database collections will be created automatically when you first run the app.

## imgproxy + MinIO Setup

### MinIO Setup
1. **Run MinIO via Docker**:
   ```bash
   docker run -p 9000:9000 -p 9001:9001 \
     -e "MINIO_ROOT_USER=minioadmin" \
     -e "MINIO_ROOT_PASSWORD=minioadmin" \
     minio/minio server /data --console-address ":9001"
   ```
2. Access MinIO Console at http://localhost:9001
3. Create a bucket named `bvado`
4. Create access key/secret key in Console → Access Keys
5. Add credentials to `.env.local`

### imgproxy Setup
1. **Run imgproxy via Docker**:
   ```bash
   docker run -p 8080:8080 \
     -e IMGPROXY_BIND=:8080 \
     darthsim/imgproxy
   ```
2. Configure imgproxy to access MinIO (see imgproxy S3 docs)
3. Add `NEXT_PUBLIC_IMGPROXY_URL` to `.env.local`

Product images are stored in MinIO and processed on-the-fly by imgproxy.

## Testing Regional Routing

### Method 1: VPN
Use a VPN to change your location and test different regions.

### Method 2: Manual Override
1. Visit `http://localhost:3000`
2. Click the region switcher in the header
3. Switch between US/CA and EU/UK

### Method 3: Cookie Manipulation
1. Open browser DevTools → Application → Cookies
2. Set `bvado-region` cookie to `us` or `eu`
3. Refresh the page

## Adding Products

Currently, products must be added directly to MongoDB. Future admin interface will support this.

Example product document:

```javascript
{
  supplier_sku: "PROD-001",
  name: "Example Product",
  description: "This is an example product description.",
  images: ["product-image-id"],
  regional_data: [
    {
      region_code: "us",
      currency: "USD",
      price: 29.99,
      stock_level: 100,
      is_active: true
    },
    {
      region_code: "eu",
      currency: "EUR",
      price: 24.99,
      stock_level: 50,
      is_active: true
    }
  ],
  category: "Electronics",
  tags: ["popular", "featured"]
}
```

## Next Steps

1. ✅ Project structure created
2. ✅ Regional routing implemented
3. ✅ Database models defined
4. ✅ Stripe integration setup
5. ✅ Admin dashboard scaffolded
6. ⏳ Add shopping cart functionality
7. ⏳ Implement user authentication
8. ⏳ Complete admin product CRUD
9. ⏳ Add order tracking
10. ⏳ Implement search and filters

## Troubleshooting

### Middleware not working
- Ensure `middleware.ts` is in the `app/` directory
- Check that the matcher pattern is correct
- Verify Next.js version is 16+

### MongoDB connection errors
- Check `MONGODB_URI` is correct
- Ensure MongoDB is running (if local)
- Check network/firewall settings (if Atlas)

### Stripe webhook errors
- Verify webhook secret matches
- Check webhook URL is accessible
- Ensure correct region header is set

### Images not loading
- Verify MinIO and imgproxy are running
- Check `NEXT_PUBLIC_IMGPROXY_URL` and `NEXT_PUBLIC_MINIO_ENDPOINT` are set
- Ensure image paths in database match MinIO object paths (e.g., "products/image.jpg")
- Verify imgproxy can access MinIO (check network/firewall settings)

