import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, subject, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required" },
        { status: 400 }
      );
    }

    // Mock: in production, send email via SMTP or email service
    const ticketId = `CT-${Date.now().toString(36).toUpperCase()}`;

    return NextResponse.json({
      success: true,
      message: "Your message has been received. We'll respond within 24 hours.",
      ticketId,
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid request body" },
      { status: 400 }
    );
  }
}
