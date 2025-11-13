#!/usr/bin/env node

/**
 * Seed script to add test banners
 * Usage: node scripts/seed-banners.js
 */

require('dotenv').config({ path: '.env.local' });
const mongoose = require('mongoose');

// Import Banner model
const BannerSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  subtitle: { type: String, trim: true },
  description: { type: String, trim: true },
  image_url: { type: String, required: true },
  link_url: { type: String, trim: true },
  link_text: { type: String, trim: true, default: 'Learn More' },
  region: { type: String, required: true, enum: ['us', 'eu'] },
  is_active: { type: Boolean, default: true },
  display_order: { type: Number, default: 0 },
  start_date: { type: Date },
  end_date: { type: Date },
}, {
  timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' },
});

const Banner = mongoose.models.Banner || mongoose.model('Banner', BannerSchema);

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/bvado';

async function seedBanners() {
  try {
    console.log('🌱 Seeding banners...\n');

    // Connect to MongoDB
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB\n');

    // Clear existing banners (optional - comment out if you want to keep existing)
    // await Banner.deleteMany({});
    // console.log('🗑️  Cleared existing banners\n');

    // Test banners for US region
    // Using placeholder images from Unsplash for testing
    const usBanners = [
      {
        title: 'Welcome to Bvado US & Canada',
        subtitle: 'Discover Quality Products',
        description: 'Shop the best products with buyer protection and secure payments',
        image_url: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&h=600&fit=crop', // Placeholder for testing
        link_url: '/us/products',
        link_text: 'Shop Now',
        region: 'us',
        is_active: true,
        display_order: 1,
      },
      {
        title: 'Summer Sale - Up to 50% Off',
        subtitle: 'Limited Time Offer',
        description: 'Don\'t miss out on our biggest sale of the year. Shop now and save!',
        image_url: 'https://images.unsplash.com/photo-1607082349566-187342175e2f?w=1200&h=600&fit=crop',
        link_url: '/us/products?sortBy=price-low',
        link_text: 'View Deals',
        region: 'us',
        is_active: true,
        display_order: 2,
      },
      {
        title: 'Free Shipping on Orders Over $50',
        subtitle: 'Fast & Reliable Delivery',
        description: 'Get your orders delivered quickly and safely to your doorstep',
        image_url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=600&fit=crop',
        link_url: '/us/products',
        link_text: 'Shop Now',
        region: 'us',
        is_active: true,
        display_order: 3,
      },
    ];

    // Test banners for EU region
    // Using placeholder images from Unsplash for testing
    const euBanners = [
      {
        title: 'Welcome to Bvado EU & UK',
        subtitle: 'Quality Products Delivered',
        description: 'Shop with confidence. GDPR compliant and secure payments.',
        image_url: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&h=600&fit=crop',
        link_url: '/eu/products',
        link_text: 'Shop Now',
        region: 'eu',
        is_active: true,
        display_order: 1,
      },
      {
        title: 'Winter Collection - New Arrivals',
        subtitle: 'Stay Warm This Season',
        description: 'Discover our latest winter collection with premium quality items',
        image_url: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=1200&h=600&fit=crop',
        link_url: '/eu/products',
        link_text: 'Explore Collection',
        region: 'eu',
        is_active: true,
        display_order: 2,
      },
      {
        title: '14-Day Return Policy',
        subtitle: 'Shop with Confidence',
        description: 'Not satisfied? Return within 14 days for a full refund',
        image_url: 'https://images.unsplash.com/photo-1556740758-90de374c12ad?w=1200&h=600&fit=crop',
        link_url: '/eu/returns',
        link_text: 'Learn More',
        region: 'eu',
        is_active: true,
        display_order: 3,
      },
    ];

    // Insert US banners
    console.log('📝 Adding US banners...');
    for (const banner of usBanners) {
      const existing = await Banner.findOne({
        title: banner.title,
        region: 'us',
      });

      if (!existing) {
        await Banner.create(banner);
        console.log(`  ✅ Created: ${banner.title}`);
      } else {
        console.log(`  ⏭️  Skipped (exists): ${banner.title}`);
      }
    }

    console.log('\n📝 Adding EU banners...');
    for (const banner of euBanners) {
      const existing = await Banner.findOne({
        title: banner.title,
        region: 'eu',
      });

      if (!existing) {
        await Banner.create(banner);
        console.log(`  ✅ Created: ${banner.title}`);
      } else {
        console.log(`  ⏭️  Skipped (exists): ${banner.title}`);
      }
    }

    console.log('\n✅ Banner seeding completed!');
    console.log('\n📌 Note: Using Unsplash placeholder images for testing');
    console.log('   Replace image_url with MinIO paths when ready for production');
    console.log('   Example: banners/us/banner-1.jpg should exist in your MinIO bucket\n');

    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding banners:', error);
    await mongoose.disconnect();
    process.exit(1);
  }
}

seedBanners();

