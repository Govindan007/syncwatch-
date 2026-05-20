import mongoose from 'mongoose';

import { env } from './env.js';

export async function connectDatabase() {
  if (!env.mongoDbUri) {
    throw new Error('Missing required environment variable: MONGODB_URI');
  }

  await mongoose.connect(env.mongoDbUri);
}
