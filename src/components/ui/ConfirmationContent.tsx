"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { CheckCircle, Package, Truck, Mail } from "lucide-react";

export default function ConfirmationContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("order") || "VY-XXXXXX";

  return (
    <div className="container-max max-w-2xl text-center">
      <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6" style={{ background: "var(--success)" }}>
        <CheckCircle size={48} className="text-white" />
      </div>
      <h1 className="text-3xl md:text-4xl font-bold mb-3">Order Confirmed!</h1>
      <p className="text-base mb-2" style={{ color: "var(--text-muted)" }}>Thank you for your purchase.</p>
      <p className="text-sm mb-8" style={{ color: "var(--text-muted)" }}>Order ID: <span className="font-bold" style={{ color: "var(--primary)" }}>{orderId}</span></p>

      <div className="card-base p-6 text-left mb-8">
        <h2 className="text-sm font-semibold mb-4">What happens next?</h2>
        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: "var(--border-light)" }}>
              <Mail size={16} style={{ color: "var(--primary)" }} />
            </div>
            <div>
              <p className="text-sm font-medium">Order Confirmation</p>
              <p className="text-xs" style={{ color: "var(--text-muted)" }}>You'll receive a confirmation email shortly.</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: "var(--border-light)" }}>
              <Package size={16} style={{ color: "var(--primary)" }} />
            </div>
            <div>
              <p className="text-sm font-medium">Processing</p>
              <p className="text-xs" style={{ color: "var(--text-muted)" }}>Your order will be processed within 1-2 business days.</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: "var(--border-light)" }}>
              <Truck size={16} style={{ color: "var(--primary)" }} />
            </div>
            <div>
              <p className="text-sm font-medium">Shipping</p>
              <p className="text-xs" style={{ color: "var(--text-muted)" }}>Track your shipment with the tracking link in your email.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex gap-3 justify-center">
        <Link href="/shop" className="btn-primary">Continue Shopping</Link>
        <Link href="/" className="btn-outline">Back to Home</Link>
      </div>
    </div>
  );
}
