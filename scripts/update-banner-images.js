#!/usr/bin/env node

/**
 * Update existing banners with placeholder images
 * Usage: node scripts/update-banner-images.js
 */

require('dotenv').config({ path: '.env.local' });
const mongoose = require('mongoose');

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

const imageUpdates = {
  us: [
    { title: 'Welcome to Bvado US & Canada', image_url: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&h=600&fit=crop' },
    { title: 'Summer Sale - Up to 50% Off', image_url: 'https://images.unsplash.com/photo-1607082349566-187342175e2f?w=1200&h=600&fit=crop' },
    { title: 'Free Shipping on Orders Over $50', image_url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=600&fit=crop' },
  ],
  eu: [
    { title: 'Welcome to Bvado EU & UK', image_url: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&h=600&fit=crop' },
    { title: 'Winter Collection - New Arrivals', image_url: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=1200&h=600&fit=crop' },
    { title: '14-Day Return Policy', image_url: 'https://images.unsplash.com/photo-1556740758-90de374c12ad?w=1200&h=600&fit=crop' },
  ],
};

async function updateBannerImages() {
  try {
    console.log('🔄 Updating banner images...\n');

    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB\n');

    // Update US banners
    console.log('📝 Updating US banners...');
    for (const update of imageUpdates.us) {
      const result = await Banner.updateOne(
        { title: update.title, region: 'us' },
        { $set: { image_url: update.image_url } }
      );
      if (result.modifiedCount > 0) {
        console.log(`  ✅ Updated: ${update.title}`);
      } else {
        console.log(`  ⏭️  Not found: ${update.title}`);
      }
    }

    // Update EU banners
    console.log('\n📝 Updating EU banners...');
    for (const update of imageUpdates.eu) {
      const result = await Banner.updateOne(
        { title: update.title, region: 'eu' },
        { $set: { image_url: update.image_url } }
      );
      if (result.modifiedCount > 0) {
        console.log(`  ✅ Updated: ${update.title}`);
      } else {
        console.log(`  ⏭️  Not found: ${update.title}`);
      }
    }

    console.log('\n✅ Banner images updated!');
    console.log('🎉 You can now test the slider on the homepage\n');

    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error updating banners:', error);
    await mongoose.disconnect();
    process.exit(1);
  }
}

updateBannerImages();

