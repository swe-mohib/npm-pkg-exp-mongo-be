import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/user.model.js';
import config from './config/index.js';

dotenv.config();

const users = [
  { name: 'Admin User', email: 'admin@example.com', password: 'password123', role: 'admin' },
  { name: 'John Doe', email: 'john@example.com', password: 'password123', role: 'user' },
  { name: 'Jane Smith', email: 'jane@example.com', password: 'password123', role: 'user' },
  { name: 'Alice Johnson', email: 'alice@example.com', password: 'password123', role: 'user' },
  { name: 'Bob Brown', email: 'bob@example.com', password: 'password123', role: 'user' }
];

async function seed() {
  try {
    console.log('🌱 Connecting to MongoDB...');
    await mongoose.connect(config.mongodbUri);
    console.log('✅ Connected.');

    console.log('🧹 Deleting existing users...');
    await User.deleteMany({});
    
    console.log('🌱 Creating users...');
    await User.create(users);
    
    console.log(`✅ Successfully seeded ${users.length} users!`);
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
}

seed();
