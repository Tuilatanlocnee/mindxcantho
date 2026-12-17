import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDatabase } from '../config/db.js';
import { seedDatabaseIfEmpty } from '../services/seedService.js';

async function runSeed() {
  try {
    await connectDatabase(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/mindx_can_tho');
    await seedDatabaseIfEmpty();
    console.log('[Seed] Done.');
  } finally {
    await mongoose.disconnect();
  }
}

runSeed().catch((err) => {
  console.error('[Seed] Failed:', err);
  process.exit(1);
});
