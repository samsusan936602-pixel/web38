import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password, name } = body;

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required" },
        { status: 400 }
      );
    }

    if (password.length < 8) {
      return NextResponse.json(
        { error: "Password must be at least 8 characters" },
        { status: 400 }
      );
    }

    // Mock: create user and return token
    const token = `mock_jwt_${Buffer.from(email).toString("base64").slice(0, 24)}`;
    const userId = `vy_user_${Date.now().toString(36)}`;

    return NextResponse.json({
      success: true,
      user: {
        id: userId,
        email,
        name: name || email.split("@")[0],
      },
      token,
      expiresIn: 604800,
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid request body" },
      { status: 400 }
    );
  }
}
