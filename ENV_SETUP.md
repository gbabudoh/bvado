# Environment Variables Setup Guide

## Quick Start

1. **Copy the example file:**
   ```bash
   cp .env.example .env.local
   ```

2. **Edit `.env.local`** with your actual credentials

3. **Restart your dev server** for changes to take effect

## Required Variables

### 🔴 Critical (Required for app to run)

#### MongoDB Connection
```env
MONGODB_URI=mongodb://localhost:27017/bvado
```
- **Local MongoDB**: `mongodb://localhost:27017/bvado`
- **MongoDB Atlas**: `mongodb+srv://username:password@cluster.mongodb.net/bvado?retryWrites=true&w=majority`
- Get Atlas connection string from: https://cloud.mongodb.com

#### Stripe US Account
```env
STRIPE_SECRET_KEY_US=sk_test_51...
STRIPE_WEBHOOK_SECRET_US=whsec_...
```
- Get from: https://dashboard.stripe.com/apikeys
- Use **test keys** for development (start with `sk_test_`)
- Use **live keys** for production (start with `sk_live_`)

#### Stripe EU Account
```env
STRIPE_SECRET_KEY_EU=sk_test_51...
STRIPE_WEBHOOK_SECRET_EU=whsec_...
```
- Separate Stripe account for EU/UK region
- Same process as US account above

### 🟡 Important (Required for images)

#### imgproxy + MinIO
```env
NEXT_PUBLIC_IMGPROXY_URL=http://localhost:8080
NEXT_PUBLIC_MINIO_ENDPOINT=http://localhost:9000
NEXT_PUBLIC_MINIO_BUCKET=bvado
MINIO_ACCESS_KEY=your-minio-access-key
MINIO_SECRET_KEY=your-minio-secret-key
```
- **MinIO**: Self-hosted S3-compatible object storage
- **imgproxy**: Fast image processing server
- Setup guides:
  - MinIO: https://min.io/docs/minio/container/index.html
  - imgproxy: https://docs.imgproxy.net/
- **Note**: `NEXT_PUBLIC_` prefix makes it available in browser

### 🟢 Optional (Can be added later)

#### Google Analytics 4
```env
NEXT_PUBLIC_GA4_MEASUREMENT_ID=G-XXXXXXXXXX
```
- Get from: https://analytics.google.com
- Format: `G-XXXXXXXXXX`
- Only needed if you want analytics tracking

#### Matomo (Self-hosted Analytics)
```env
NEXT_PUBLIC_MATOMO_URL=https://your-matomo-instance.com
NEXT_PUBLIC_MATOMO_SITE_ID=1
```
- Only needed if using self-hosted Matomo for GDPR compliance
- Leave empty if not using

#### Dropshipping APIs
```env
SPOCKET_API_KEY=your-spocket-key
PRINTFUL_API_KEY=your-printful-key
```
- Only needed if integrating with dropshipping partners
- Leave empty if not using

#### App URL
```env
NEXT_PUBLIC_APP_URL=http://localhost:3000
```
- Development: `http://localhost:3000`
- Production: `https://yourdomain.com`
- Used for webhook URLs and redirects

## Getting Your Credentials

### MongoDB Atlas Setup
1. Go to https://cloud.mongodb.com
2. Create a free cluster
3. Click "Connect" → "Connect your application"
4. Copy the connection string
5. Replace `<password>` with your database password

### Stripe Setup
1. Go to https://dashboard.stripe.com/register
2. Create two separate accounts (one for US, one for EU)
3. For each account:
   - Go to Developers → API keys
   - Copy the "Secret key" (starts with `sk_test_` for test mode)
   - For webhooks:
     - Go to Developers → Webhooks
     - Click "Add endpoint"
     - URL: `https://yourdomain.com/api/webhook`
     - Select events: `checkout.session.completed`, `charge.refunded`
     - Copy the "Signing secret" (starts with `whsec_`)

### imgproxy + MinIO Setup

#### MinIO Setup
1. **Install MinIO** (Docker recommended):
   ```bash
   docker run -p 9000:9000 -p 9001:9001 \
     -e "MINIO_ROOT_USER=minioadmin" \
     -e "MINIO_ROOT_PASSWORD=minioadmin" \
     minio/minio server /data --console-address ":9001"
   ```
2. Access MinIO Console at http://localhost:9001
3. Create a bucket named `bvado` (or your preferred name)
4. Create access key and secret key in MinIO Console
5. Set environment variables:
   - `NEXT_PUBLIC_MINIO_ENDPOINT` - MinIO endpoint URL
   - `NEXT_PUBLIC_MINIO_BUCKET` - Bucket name
   - `MINIO_ACCESS_KEY` - Access key
   - `MINIO_SECRET_KEY` - Secret key

#### imgproxy Setup
1. **Install imgproxy** (Docker recommended):
   ```bash
   docker run -p 8080:8080 \
     -e IMGPROXY_BIND=:8080 \
     -e IMGPROXY_LOCAL_FILESYSTEM_ROOT=/ \
     darthsim/imgproxy
   ```
2. Configure imgproxy to access MinIO (see imgproxy docs for S3 configuration)
3. Set environment variable:
   - `NEXT_PUBLIC_IMGPROXY_URL` - imgproxy server URL (e.g., http://localhost:8080)

## Testing Your Setup

After setting up `.env.local`, test each integration:

### Test MongoDB Connection
```bash
npm run dev
```
- Check console for: `✅ MongoDB connected successfully`
- If error, verify `MONGODB_URI` is correct

### Test Stripe (Local Development)
```bash
# Install Stripe CLI
# https://stripe.com/docs/stripe-cli

# Forward webhooks to local server
stripe listen --forward-to localhost:3000/api/webhook
```
- This gives you a webhook secret for local testing
- Use the `whsec_...` value in `STRIPE_WEBHOOK_SECRET_US` or `STRIPE_WEBHOOK_SECRET_EU`

### Test imgproxy + MinIO
- Upload a test image to MinIO bucket
- Use the object path (e.g., `products/test-image.jpg`) in a product's `images` array
- Verify images load on product pages through imgproxy

## Security Notes

⚠️ **Never commit `.env.local` to git!**
- It's already in `.gitignore`
- Contains sensitive credentials
- Use `.env.example` as a template (no real values)

✅ **Best Practices:**
- Use test keys for development
- Rotate keys if exposed
- Use different keys for staging/production
- Never share `.env.local` files

## Troubleshooting

### "MONGODB_URI environment variable is not set"
- Make sure `.env.local` exists in project root
- Verify variable name is exactly `MONGODB_URI`
- Restart dev server after changes

### "STRIPE_SECRET_KEY_US environment variable is not set"
- Check variable names match exactly
- Ensure no extra spaces or quotes
- Restart dev server

### Images not loading
- Verify `NEXT_PUBLIC_IMGPROXY_URL` and `NEXT_PUBLIC_MINIO_ENDPOINT` are set
- Check MinIO credentials are correct
- Ensure imgproxy is running and accessible
- Verify image paths in database match MinIO object paths
- Check imgproxy can access MinIO (network/firewall settings)

### Webhooks not working
- Verify webhook URL is accessible
- Check webhook secret matches Stripe dashboard
- Use Stripe CLI for local testing

## Next Steps

Once environment variables are set:
1. ✅ Start MongoDB (local or Atlas)
2. ✅ Configure Stripe accounts
3. ✅ Set up Cloudinary
4. ✅ Run `npm run dev`
5. ✅ Test the application

For production deployment:
- Set environment variables in your hosting platform (Vercel, etc.)
- Use production Stripe keys
- Update `NEXT_PUBLIC_APP_URL` to your domain

