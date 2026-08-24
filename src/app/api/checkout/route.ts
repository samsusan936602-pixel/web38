import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { items, contact, shippingAddress } = body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json(
        { error: "Cart is empty" },
        { status: 400 }
      );
    }

    if (!contact?.email || !shippingAddress?.address) {
      return NextResponse.json(
        { error: "Contact and shipping address are required" },
        { status: 400 }
      );
    }

    // Mock order creation
    const orderId = `VY-${Date.now().toString(36).toUpperCase()}`;
    const subtotal = items.reduce(
      (sum: number, item: { price: number; quantity: number }) =>
        sum + item.price * item.quantity,
      0
    );
    const tax = subtotal * 0.08;
    const shipping = subtotal >= 75 ? 0 : 7.99;
    const total = subtotal + tax + shipping;

    return NextResponse.json({
      success: true,
      order: {
        id: orderId,
        status: "confirmed",
        items,
        contact,
        shippingAddress,
        totals: {
          subtotal: Number(subtotal.toFixed(2)),
          tax: Number(tax.toFixed(2)),
          shipping,
          total: Number(total.toFixed(2)),
        },
        estimatedDelivery: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
        createdAt: new Date().toISOString(),
      },
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid request body" },
      { status: 400 }
    );
  }
}
