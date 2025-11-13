#!/usr/bin/env node

/**
 * Generate Admin Password Hash
 * Usage: node scripts/generate-admin-password.js [password]
 */

const crypto = require('crypto');

const password = process.argv[2] || 'admin123';

if (!password) {
  console.error('Usage: node scripts/generate-admin-password.js [password]');
  process.exit(1);
}

const hash = crypto.createHash('sha256').update(password).digest('hex');
const sessionSecret = crypto.randomBytes(32).toString('hex');

console.log('\n🔐 Admin Password Hash Generator\n');
console.log('Password:', password);
console.log('Hash:', hash);
console.log('\n📝 Add to .env.local:');
console.log(`ADMIN_PASSWORD_HASH=${hash}`);
console.log(`ADMIN_SESSION_SECRET=${sessionSecret}`);
console.log('\n✅ Copy these values to your .env.local file\n');

