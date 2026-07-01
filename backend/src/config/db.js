import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { autoSeed } from './seedData.js';

dotenv.config();

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/bharath-marriage');
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    
    // Auto-seed if database has no profiles
    await autoSeed();
  } catch (error) {
    console.error(`Error connecting to MongoDB: ${error.message}`);
    process.exit(1);
  }
};

export default connectDB;
