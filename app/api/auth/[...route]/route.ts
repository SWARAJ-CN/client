import crypto from "crypto";
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/config/db";
import User from "@/lib/models/User";

const hashPassword = (password: string) => {
  return crypto.createHash("sha256").update(password).digest("hex");
};

export async function POST(request: Request, { params }: { params: Promise<{ route?: string[] }> }) {
  await connectDB();

  const { route } = await params;
  const action = route?.[0];

  const body = await request.json();

  if (action === "register") {
    const { name, email, password } = body;

    if (!name || !email || !password) {
      return NextResponse.json({ message: "All fields are required" }, { status: 400 });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return NextResponse.json({ message: "User already exists" }, { status: 409 });
    }

    const user = await User.create({ name, email, password: hashPassword(password) });

    return NextResponse.json({
      message: "User registered successfully",
      user: { id: user._id, name: user.name, email: user.email },
    }, { status: 201 });
  }

  if (action === "login") {
    const { email, password } = body;

    if (!email || !password) {
      return NextResponse.json({ message: "Email and password are required" }, { status: 400 });
    }

    const user = await User.findOne({ email, password: hashPassword(password) });

    if (!user) {
      return NextResponse.json({ message: "Invalid email or password" }, { status: 401 });
    }

    return NextResponse.json({
      message: "Login successful",
      user: { id: user._id, name: user.name, email: user.email },
    });
  }

  return NextResponse.json({ message: "Invalid route" }, { status: 404 });
}
