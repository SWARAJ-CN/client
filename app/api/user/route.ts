import { connectDB } from "@/lib/config/db";
import mongoose from "mongoose";
import { NextResponse } from "next/server";

export async function GET() {
  await connectDB();

  const user = await mongoose.connection
    .collection("userProfile")
    .find({})
    .toArray();

  return NextResponse.json(user);
}