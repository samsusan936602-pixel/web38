"use client";

import { useCartStore } from "@/lib/store";
import { X, Plus, Minus, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { formatPrice, FREE_SHIPPING_THRESHOLD } from "@/lib/utils";

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity } = useCartStore();

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const remaining = FREE_SHIPPING_THRESHOLD - subtotal;

  return (
    <div className="fixed inset-0 z-[80] flex items-start justify-center pt-20 px-4">
      <div
        className="absolute inset-0 bg-black/40"
        onClick={closeCart}
      />
      <div
        className="relative w-full max-w-md rounded-2xl shadow-2xl animate-scale-in overflow-hidden"
        style={{ background: "var(--surface)", maxHeight: "75vh", display: "flex", flexDirection: "column" }}
      >
        <div className="flex items-center justify-between p-5 border-b" style={{ borderColor: "var(--border)" }}>
          <h2 className="text-lg font-semibold flex items-center gap-2">
            <ShoppingBag size={20} /> Your Cart ({items.length})
          </h2>
          <button onClick={closeCart} aria-label="Close cart">
            <X size={20} />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="p-8 text-center flex-1 flex flex-col items-center justify-center">
            <ShoppingBag size={48} style={{ color: "var(--text-muted)" }} className="mb-4 opacity-40" />
            <p className="text-sm mb-4" style={{ color: "var(--text-muted)" }}>Your cart is empty</p>
            <Link href="/shop" onClick={closeCart} className="btn-primary text-sm">
              Start Shopping
            </Link>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {remaining > 0 && (
                <div className="text-xs text-center p-2 rounded-lg" style={{ background: "var(--accent)", color: "var(--dark)" }}>
                  Add {formatPrice(remaining)} more for FREE shipping!
                </div>
              )}
              {items.map((item) => (
                <div key={`${item.productId}-${item.variantId}`} className="flex gap-3">
                  <div
                    className="w-16 h-16 rounded-lg flex-shrink-0 bg-cover bg-center"
                    style={{ backgroundImage: `url(${item.image})`, backgroundSize: "cover" }}
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-medium truncate">{item.title}</h4>
                    <p className="text-xs mb-1" style={{ color: "var(--text-muted)" }}>{item.variantTitle}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQuantity(item.productId, item.variantId, item.quantity - 1)}
                          className="w-6 h-6 rounded-full flex items-center justify-center"
                          style={{ border: "1px solid var(--border)" }}
                        >
                          <Minus size={12} />
                        </button>
                        <span className="text-sm font-medium">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.productId, item.variantId, item.quantity + 1)}
                          className="w-6 h-6 rounded-full flex items-center justify-center"
                          style={{ border: "1px solid var(--border)" }}
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                      <span className="text-sm font-semibold">{formatPrice(item.price * item.quantity)}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => removeItem(item.productId, item.variantId)}
                    className="text-xs"
                    style={{ color: "var(--text-muted)" }}
                  >
                    <X size={14} />
                  </button>
                </div>
              ))}
            </div>

            <div className="p-5 border-t" style={{ borderColor: "var(--border)" }}>
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm" style={{ color: "var(--text-muted)" }}>Subtotal</span>
                <span className="text-lg font-bold">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex gap-2">
                <Link href="/cart" onClick={closeCart} className="btn-outline text-sm flex-1">
                  View Cart
                </Link>
                <Link href="/checkout" onClick={closeCart} className="btn-accent text-sm flex-1">
                  Checkout
                </Link>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
