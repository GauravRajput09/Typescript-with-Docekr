import mongoose from 'mongoose';

/**
 * Connect to MongoDB using MONGO_URI from environment variables.
 */
export async function connectDB(): Promise<typeof mongoose> {
  const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/crud_app';

  const conn = await mongoose.connect(mongoUri);
  console.log(`MongoDB connected: ${conn.connection.host}`);
  return conn;
}