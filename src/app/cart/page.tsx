"use client";

import Link from "next/link";
import { useCartStore } from "@/lib/store";
import { formatPrice, FREE_SHIPPING_THRESHOLD, TAX_RATE } from "@/lib/utils";
import { Plus, Minus, X, ShoppingBag, ArrowRight } from "lucide-react";

export default function CartPage() {
  const { items, removeItem, updateQuantity } = useCartStore();

  if (items.length === 0) {
    return (
      <div className="section-padding">
        <div className="container-max text-center">
          <ShoppingBag size={64} className="mx-auto mb-6 opacity-20" style={{ color: "var(--text-muted)" }} />
          <h1 className="text-3xl font-bold mb-4">Your Cart is Empty</h1>
          <p className="mb-8" style={{ color: "var(--text-muted)" }}>Discover our premium travel organization products.</p>
          <Link href="/shop" className="btn-primary">Start Shopping</Link>
        </div>
      </div>
    );
  }

  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const tax = subtotal * TAX_RATE;
  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 7.99;
  const total = subtotal + tax + shipping;

  return (
    <div className="section-padding">
      <div className="container-max">
        <h1 className="text-3xl md:text-4xl font-bold mb-8">Shopping Cart</h1>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-4">
            {items.map((item) => (
              <div key={`${item.productId}-${item.variantId}`} className="flex gap-4 p-4 card-base">
                <div
                  className="w-24 h-24 rounded-lg flex-shrink-0 bg-cover bg-center"
                  style={{ backgroundImage: `url(${item.image})` }}
                />
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-2">
                    <Link href={`/product/${item.slug}`} className="font-medium hover:opacity-70">{item.title}</Link>
                    <button onClick={() => removeItem(item.productId, item.variantId)} className="text-sm" style={{ color: "var(--text-muted)" }}>
                      <X size={16} />
                    </button>
                  </div>
                  <p className="text-sm mb-3" style={{ color: "var(--text-muted)" }}>{item.variantTitle}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => updateQuantity(item.productId, item.variantId, item.quantity - 1)}
                        className="w-8 h-8 rounded-full flex items-center justify-center"
                        style={{ border: "1px solid var(--border)" }}
                      >
                        <Minus size={14} />
                      </button>
                      <span className="font-medium">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.productId, item.variantId, item.quantity + 1)}
                        className="w-8 h-8 rounded-full flex items-center justify-center"
                        style={{ border: "1px solid var(--border)" }}
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    <span className="font-bold">{formatPrice(item.price * item.quantity)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="md:col-span-1">
            <div className="card-base p-6 sticky top-24">
              <h2 className="text-lg font-semibold mb-4">Order Summary</h2>
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span style={{ color: "var(--text-muted)" }}>Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span style={{ color: "var(--text-muted)" }}>Shipping</span>
                  <span>{shipping === 0 ? "FREE" : formatPrice(shipping)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span style={{ color: "var(--text-muted)" }}>Tax (8%)</span>
                  <span>{formatPrice(tax)}</span>
                </div>
              </div>
              <div className="border-t pt-4 mb-6" style={{ borderColor: "var(--border)" }}>
                <div className="flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span>{formatPrice(total)}</span>
                </div>
              </div>
              {subtotal < FREE_SHIPPING_THRESHOLD && (
                <p className="text-xs text-center mb-4" style={{ color: "var(--accent)" }}>
                  Add {formatPrice(FREE_SHIPPING_THRESHOLD - subtotal)} more for FREE shipping!
                </p>
              )}
              <Link href="/checkout" className="btn-accent w-full">
                Checkout <ArrowRight size={16} />
              </Link>
              <Link href="/shop" className="btn-outline w-full mt-2">Continue Shopping</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
