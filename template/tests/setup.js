import mongoose from 'mongoose';
import dotenv from 'dotenv';
import config from '../src/config/index.js';

dotenv.config();

beforeAll(async () => {
  let testUri = process.env.MONGODB_TEST_URI;
  if (!testUri) {
    const baseUri = config.mongodbUri;
    if (baseUri.includes('?')) {
      const [base, query] = baseUri.split('?');
      testUri = `${base}-test?${query}`;
    } else {
      testUri = `${baseUri}-test`;
    }
  }
  await mongoose.connect(testUri);
});

afterAll(async () => {
  if (mongoose.connection.readyState !== 0) {
    try {
      await mongoose.connection.dropDatabase();
    } catch (_) {
      // Ignore cleanup error if already dropped
    }
    await mongoose.connection.close();
  }
});

afterEach(async () => {
  if (mongoose.connection.readyState !== 0) {
    const collections = mongoose.connection.collections;
    for (const key in collections) {
      const collection = collections[key];
      await collection.deleteMany();
    }
  }
});
