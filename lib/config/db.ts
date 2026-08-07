import mongoose from "mongoose";

const MONGODB_URL = process.env.MONGODB_URL!;

if (!MONGODB_URL) {
  throw new Error("MONGODB_URL is missing");
}

let isConnected = false;

export async function connectDB() {
  if (isConnected) return;

  try {
    await mongoose.connect(MONGODB_URL);

    isConnected = true;

    console.log("✅ DB Connected");
  } catch (error) {
    console.error("MongoDB connection failed:", error);
    throw error;
  }
}