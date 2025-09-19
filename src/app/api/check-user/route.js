// src/app/api/check-user/route.js
import { NextResponse } from "next/server";
import connectDb from "@/db/connectDb";
import User from "@/models/User";

export async function POST(req) {
  try {
    await connectDb();

    const { email, type } = await req.json();

    if (!email) {
      return NextResponse.json(
        { error: "Email is required" },
        { status: 400 }
      );
    }

    if (!type) {
      return NextResponse.json(
        { error: "User type is required" },
        { status: 400 }
      );
    }

    // Check if a user with the same email AND type exists
    const user = await User.findOne({ email, type });

    if (user) {
      // User exists for this type
      return NextResponse.json({ exists: true, username: user.username });
    } else {
      // User not found for this type
      return NextResponse.json({ exists: false });
    }
  } catch (err) {
    return NextResponse.json(
      { error: err.message || "Something went wrong" },
      { status: 500 }
    );
  }
}
