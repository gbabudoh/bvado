# Environment Variables Quick Reference

## 🚀 Quick Setup

```bash
# Run the setup script
npm run setup:env

# Or manually copy
cp .env.example .env.local
```

Then edit `.env.local` with your actual values.

---

## Required Variables Checklist

### ✅ Critical (App won't work without these)

- [ ] `MONGODB_URI` - Database connection string
- [ ] `STRIPE_SECRET_KEY_US` - Stripe US account secret key
- [ ] `STRIPE_WEBHOOK_SECRET_US` - Stripe US webhook secret
- [ ] `STRIPE_SECRET_KEY_EU` - Stripe EU account secret key  
- [ ] `STRIPE_WEBHOOK_SECRET_EU` - Stripe EU webhook secret
- [ ] `NEXT_PUBLIC_IMGPROXY_URL` - imgproxy server URL
- [ ] `NEXT_PUBLIC_MINIO_ENDPOINT` - MinIO endpoint URL
- [ ] `NEXT_PUBLIC_MINIO_BUCKET` - MinIO bucket name
- [ ] `MINIO_ACCESS_KEY` - MinIO access key
- [ ] `MINIO_SECRET_KEY` - MinIO secret key

### 📊 Optional (Can add later)

- [ ] `NEXT_PUBLIC_GA4_MEASUREMENT_ID` - Google Analytics ID
- [ ] `NEXT_PUBLIC_MATOMO_URL` - Matomo instance URL
- [ ] `NEXT_PUBLIC_MATOMO_SITE_ID` - Matomo site ID
- [ ] `SPOCKET_API_KEY` - Spocket API key
- [ ] `PRINTFUL_API_KEY` - Printful API key
- [ ] `NEXT_PUBLIC_APP_URL` - App base URL

---

## Variable Reference

| Variable | Required | Type | Description |
|----------|----------|------|-------------|
| `MONGODB_URI` | ✅ Yes | String | MongoDB connection string |
| `STRIPE_SECRET_KEY_US` | ✅ Yes | String | Stripe US secret key (starts with `sk_test_` or `sk_live_`) |
| `STRIPE_WEBHOOK_SECRET_US` | ✅ Yes | String | Stripe US webhook secret (starts with `whsec_`) |
| `STRIPE_SECRET_KEY_EU` | ✅ Yes | String | Stripe EU secret key |
| `STRIPE_WEBHOOK_SECRET_EU` | ✅ Yes | String | Stripe EU webhook secret |
| `NEXT_PUBLIC_IMGPROXY_URL` | ✅ Yes | String | imgproxy server URL (e.g., http://localhost:8080) |
| `NEXT_PUBLIC_MINIO_ENDPOINT` | ✅ Yes | String | MinIO endpoint URL (e.g., http://localhost:9000) |
| `NEXT_PUBLIC_MINIO_BUCKET` | ✅ Yes | String | MinIO bucket name |
| `MINIO_ACCESS_KEY` | ✅ Yes | String | MinIO access key |
| `MINIO_SECRET_KEY` | ✅ Yes | String | MinIO secret key |
| `NEXT_PUBLIC_GA4_MEASUREMENT_ID` | ⚪ Optional | String | GA4 measurement ID (format: `G-XXXXXXXXXX`) |
| `NEXT_PUBLIC_MATOMO_URL` | ⚪ Optional | String | Matomo instance URL |
| `NEXT_PUBLIC_MATOMO_SITE_ID` | ⚪ Optional | String | Matomo site ID |
| `SPOCKET_API_KEY` | ⚪ Optional | String | Spocket API key |
| `PRINTFUL_API_KEY` | ⚪ Optional | String | Printful API key |
| `NEXT_PUBLIC_APP_URL` | ⚪ Optional | String | App base URL (defaults to `http://localhost:3000`) |

---

## Example `.env.local` File

```env
# MongoDB
MONGODB_URI=mongodb://localhost:27017/bvado

# Stripe US
STRIPE_SECRET_KEY_US=sk_test_51AbCdEfGhIjKlMnOpQrStUvWxYz1234567890
STRIPE_WEBHOOK_SECRET_US=whsec_AbCdEfGhIjKlMnOpQrStUvWxYz1234567890

# Stripe EU
STRIPE_SECRET_KEY_EU=sk_test_51ZxYwVuTsRqPoNmLkJiHgFeDcBa9876543210
STRIPE_WEBHOOK_SECRET_EU=whsec_ZxYwVuTsRqPoNmLkJiHgFeDcBa9876543210

# imgproxy + MinIO
NEXT_PUBLIC_IMGPROXY_URL=http://localhost:8080
NEXT_PUBLIC_MINIO_ENDPOINT=http://localhost:9000
NEXT_PUBLIC_MINIO_BUCKET=bvado
MINIO_ACCESS_KEY=minioadmin
MINIO_SECRET_KEY=minioadmin

# Analytics (Optional)
NEXT_PUBLIC_GA4_MEASUREMENT_ID=G-XXXXXXXXXX

# App URL
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

---

## Where to Get Credentials

### MongoDB
- **Local**: Install MongoDB locally, use `mongodb://localhost:27017/bvado`
- **Atlas**: https://cloud.mongodb.com → Create cluster → Connect → Get connection string

### Stripe
- **Dashboard**: https://dashboard.stripe.com/apikeys
- **Webhooks**: https://dashboard.stripe.com/webhooks → Add endpoint → Copy signing secret

### imgproxy + MinIO
- **MinIO**: Self-hosted S3-compatible object storage
  - Docker: `docker run -p 9000:9000 -p 9001:9001 minio/minio server /data`
  - Console: http://localhost:9001
- **imgproxy**: Fast image processing server
  - Docker: `docker run -p 8080:8080 darthsim/imgproxy`
  - Docs: https://docs.imgproxy.net/

### Google Analytics
- **Dashboard**: https://analytics.google.com → Admin → Data Streams → Measurement ID

---

## Testing Your Setup

After filling in `.env.local`:

1. **Restart dev server**: `npm run dev`
2. **Check console** for MongoDB connection: `✅ MongoDB connected successfully`
3. **Test Stripe**: Try creating a checkout session
4. **Test Cloudinary**: Upload an image and verify it loads

---

## Notes

- ⚠️ **Never commit `.env.local`** - it's in `.gitignore`
- 🔄 **Restart server** after changing environment variables
- 🔑 **Use test keys** for development (`sk_test_...`)
- 🌐 **`NEXT_PUBLIC_` prefix** makes variables available in the browser
- 📝 See `ENV_SETUP.md` for detailed setup instructions

