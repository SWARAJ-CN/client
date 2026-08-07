import { connectDB } from "@/lib/config/db";
import User from "@/lib/models/User";
import { NextResponse, type NextRequest } from "next/server";

export async function POST(request: Request) {
  try {
    await connectDB();

    const { name, email, password } = await request.json();

    if (!name || !email || !password) {
      return NextResponse.json(
        { message: "Name, email, and password are required" },
        { status: 400 }
      );
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return NextResponse.json(
        { message: "User already exists" },
        { status: 409 }
      );
    }

    const user = await User.create({ name, email, password });

    return NextResponse.json(
      {
        message: "User created successfully",
        user: { id: user._id, name: user.name, email: user.email },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error creating user:", error);

    return NextResponse.json(
      { message: "Failed to create user" },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  const id = request.nextUrl.searchParams.get("mongoId");
  const response = await User.findById(id)
  const user = {
    email:response.email,
    name:response.name
  }
  return NextResponse.json({ user:user });
}
