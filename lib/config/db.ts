import mongoose from "mongoose";

export const connectDB = async (): Promise<void> => {
  if (mongoose.connection.readyState === 1) {
    return;
  }

  const url = process.env.MONGODB_URL;

  if (!url) {
    throw new Error("MONGODB_URL is not defined");
  }

  await mongoose.connect(url);

  console.log("DB Connected");
};