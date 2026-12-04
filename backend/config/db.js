import mongoose from 'mongoose';

/**
 * Connect to MongoDB Atlas using Mongoose.
 * Reads the connection string from process.env.MONGO_URI.
 */
export async function connectDB() {
  const mongoUri = process.env.MONGODB_URI || process.env.MONGO_URI;

  if (!mongoUri || mongoUri.includes('<username>') || mongoUri.includes('<password>')) {
    console.error(
      'MongoDB connection skipped: Please set a valid MONGO_URI in backend/.env.'
    );
    return false;
  }

  // Register connection lifecycle listeners
  mongoose.connection.on('connected', () => {
    console.log('MongoDB Atlas connected successfully.');
  });

  mongoose.connection.on('error', (err) => {
    console.error('MongoDB connection error:', err.message);
  });

  mongoose.connection.on('disconnected', () => {
    console.warn('MongoDB disconnected. Attempting to maintain connection...');
  });

  try {
    const conn = await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 5000,
    });
    console.log(`MongoDB Host: ${conn.connection.host} | DB: ${conn.connection.name}`);
    return true;
  } catch (error) {
    console.error('Failed to connect to MongoDB Atlas:', error.message);
    return false;
  }
}
