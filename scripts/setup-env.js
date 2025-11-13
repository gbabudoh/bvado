#!/usr/bin/env node

/**
 * Environment Setup Script
 * Helps create .env.local from .env.example
 */

const fs = require('fs');
const path = require('path');

const envExamplePath = path.join(process.cwd(), '.env.example');
const envLocalPath = path.join(process.cwd(), '.env.local');

console.log('🔧 Bvado Environment Setup\n');

// Check if .env.example exists
if (!fs.existsSync(envExamplePath)) {
  console.error('❌ .env.example not found!');
  console.log('Creating .env.example template...\n');
  
  const template = `# MongoDB Connection
MONGODB_URI=mongodb://localhost:27017/bvado

# Stripe US Account
STRIPE_SECRET_KEY_US=sk_test_51YourUSSecretKeyHere
STRIPE_WEBHOOK_SECRET_US=whsec_YourUSWebhookSecretHere

# Stripe EU Account
STRIPE_SECRET_KEY_EU=sk_test_51YourEUSecretKeyHere
STRIPE_WEBHOOK_SECRET_EU=whsec_YourEUWebhookSecretHere

# imgproxy + MinIO
NEXT_PUBLIC_IMGPROXY_URL=http://localhost:8080
NEXT_PUBLIC_MINIO_ENDPOINT=http://localhost:9000
NEXT_PUBLIC_MINIO_BUCKET=bvado
MINIO_ACCESS_KEY=your-minio-access-key
MINIO_SECRET_KEY=your-minio-secret-key

# Analytics (Optional)
NEXT_PUBLIC_GA4_MEASUREMENT_ID=
NEXT_PUBLIC_MATOMO_URL=
NEXT_PUBLIC_MATOMO_SITE_ID=

# Dropshipping (Optional)
SPOCKET_API_KEY=
PRINTFUL_API_KEY=

# App URL
NEXT_PUBLIC_APP_URL=http://localhost:3000
`;

  fs.writeFileSync(envExamplePath, template);
  console.log('✅ Created .env.example\n');
}

// Check if .env.local already exists
if (fs.existsSync(envLocalPath)) {
  console.log('⚠️  .env.local already exists!');
  console.log('   If you want to recreate it, delete it first and run this script again.\n');
  process.exit(0);
}

// Copy .env.example to .env.local
try {
  const content = fs.readFileSync(envExamplePath, 'utf8');
  fs.writeFileSync(envLocalPath, content);
  
  console.log('✅ Created .env.local from .env.example');
  console.log('\n📝 Next steps:');
  console.log('   1. Open .env.local in your editor');
  console.log('   2. Fill in your actual credentials');
  console.log('   3. See ENV_SETUP.md for detailed instructions');
  console.log('\n⚠️  Remember: Never commit .env.local to git!\n');
} catch (error) {
  console.error('❌ Error creating .env.local:', error.message);
  process.exit(1);
}

