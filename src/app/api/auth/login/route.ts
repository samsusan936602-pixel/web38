import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password } = body;

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required" },
        { status: 400 }
      );
    }

    // Mock: accept any email/password combination
    const token = `mock_jwt_${Buffer.from(email).toString("base64").slice(0, 24)}`;
    const userId = `vy_user_${Date.now().toString(36)}`;

    return NextResponse.json({
      success: true,
      user: {
        id: userId,
        email,
        name: email.split("@")[0],
      },
      token,
      expiresIn: 604800, // 7 days
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid request body" },
      { status: 400 }
    );
  }
}
