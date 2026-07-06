import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI;
    if (!mongoURI) {
      console.warn("WARNING: MONGODB_URI is not defined in .env! Backend might fail to connect to database.");
      return;
    }

    await mongoose.connect(mongoURI, {
      dbName: process.env.MONGODB_DB || "finbuddy"
    });
    console.log(`MongoDB Connected successfully to ${mongoose.connection.host}`);
  } catch (error) {
    console.error("MongoDB connection error:", error);
    process.exit(1);
  }
};

export default connectDB;
