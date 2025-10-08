/*
  Seed script to create demo users for Luma.
  Usage:
    1) Ensure MongoDB is running
    2) Set env MONGO_URL (and optional PORT) in server/.env
    3) From server/: npm run seed
*/

const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
require('dotenv').config();

const User = require('../models/userModel');

const DEFAULT_MONGO = 'mongodb://localhost:27017/luma';
const MONGO_URL = process.env.MONGO_URL || DEFAULT_MONGO;

// Simple base64 SVG avatar (neutral placeholder)
const placeholderSvgBase64 = Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#7c5cff"/><stop offset="100%" stop-color="#9a86f3"/></linearGradient></defs><rect width="64" height="64" rx="12" fill="url(#g)"/><circle cx="32" cy="26" r="10" fill="white" opacity="0.9"/><rect x="14" y="40" width="36" height="14" rx="7" fill="white" opacity="0.85"/></svg>`
).toString('base64');

async function up() {
  await mongoose.connect(MONGO_URL, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });

  const users = [
    { username: 'test1', email: 'test1@example.com' },
    { username: 'test2', email: 'test2@example.com' },
    { username: 'test3', email: 'test3@example.com' },
    { username: 'test4', email: 'test4@example.com' },
    { username: 'test5', email: 'test5@example.com' },
  ];

  const passwordHash = await bcrypt.hash('password123', 10);

  for (const u of users) {
    const exists = await User.findOne({
      $or: [{ username: u.username }, { email: u.email }],
    });
    if (exists) {
      console.log(`✔ User exists: ${u.username}`);
      continue;
    }
    await User.create({
      username: u.username,
      email: u.email,
      password: passwordHash,
      isAvatarImageSet: true,
      avatarImage: placeholderSvgBase64,
    });
    console.log(`➕ Created user: ${u.username} / password123`);
  }

  await mongoose.disconnect();
  console.log('✅ Seed completed.');
}

up().catch((e) => {
  console.error('Seed failed:', e);
  process.exit(1);
});
