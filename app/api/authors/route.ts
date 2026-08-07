import { connectDB } from "@/lib/config/db";
import mongoose from "mongoose";
import { NextResponse } from "next/server";

export async function GET() {
  await connectDB();

  const authors = await mongoose.connection
    .collection("authorTable")
    .find({})
    .toArray();

  return NextResponse.json(authors);
}