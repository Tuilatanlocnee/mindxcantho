import mongoose from 'mongoose';

/**
 * Connect to MongoDB with sensible timeout and clear Vietnamese/English diagnostics.
 */
export async function connectDatabase(mongoUri) {
  if (!mongoUri) {
    throw new Error('MONGO_URI is missing in environment configuration.');
  }

  mongoose.set('strictQuery', true);

  await mongoose.connect(mongoUri, {
    serverSelectionTimeoutMS: 8000,
  });

  console.log(`[MongoDB] Connected successfully to ${mongoose.connection.name}`);
  return mongoose.connection;
}
