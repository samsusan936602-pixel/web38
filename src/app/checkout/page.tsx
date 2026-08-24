"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useCartStore, useToastStore } from "@/lib/store";
import { formatPrice, FREE_SHIPPING_THRESHOLD, TAX_RATE } from "@/lib/utils";
import { Check, ArrowRight, ArrowLeft } from "lucide-react";
import PaymentIcons from "@/components/payment/PaymentIcons";
import PaymentDetails, { emptyMockPaymentDetails } from "@/components/checkout/PaymentDetails";
import { maskCardNumber } from "@/lib/checkout/payment";

type Step = "contact" | "address" | "payment" | "review";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, clearCart } = useCartStore();
  const addToast = useToastStore((s) => s.addToast);
  const [step, setStep] = useState<Step>("contact");
  const [form, setForm] = useState({
    email: "", firstName: "", lastName: "", phone: "",
    address: "", apartment: "", city: "", state: "", zip: "", country: "United States",
  });
  const [payment, setPayment] = useState(emptyMockPaymentDetails);
  const [placingOrder, setPlacingOrder] = useState(false);

  if (items.length === 0) {
    return (
      <div className="section-padding">
        <div className="container-max text-center">
          <h1 className="text-3xl font-bold mb-4">Your Cart is Empty</h1>
          <Link href="/shop" className="btn-primary">Start Shopping</Link>
        </div>
      </div>
    );
  }

  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const tax = subtotal * TAX_RATE;
  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 7.99;
  const total = subtotal + tax + shipping;

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === "contact") setStep("address");
    else if (step === "address") setStep("payment");
  };

  const handlePlaceOrder = async () => {
    setPlacingOrder(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((i) => ({
            productId: i.productId,
            title: i.title,
            variantId: i.variantId,
            variantTitle: i.variantTitle,
            price: i.price,
            quantity: i.quantity,
          })),
          contact: {
            email: form.email,
            firstName: form.firstName,
            lastName: form.lastName,
            phone: form.phone,
          },
          shippingAddress: {
            address: form.address,
            apartment: form.apartment,
            city: form.city,
            state: form.state,
            zip: form.zip,
            country: form.country,
          },
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        addToast(data.error || "Order failed", "error");
        return;
      }
      addToast("Order placed successfully!");
      clearCart();
      router.push(`/checkout/confirmation?order=${data.order.id}`);
    } catch {
      addToast("Network error. Please try again.", "error");
    } finally {
      setPlacingOrder(false);
    }
  };

  const steps: { key: Step; label: string }[] = [
    { key: "contact", label: "Contact" },
    { key: "address", label: "Shipping" },
    { key: "payment", label: "Payment" },
    { key: "review", label: "Review" },
  ];
  const currentStepIndex = steps.findIndex((s) => s.key === step);

  return (
    <div className="section-padding">
      <div className="container-max">
        <h1 className="text-3xl font-bold mb-8">Checkout</h1>

        {/* Steps */}
        <div className="flex items-center gap-4 mb-8">
          {steps.map((s, i) => (
            <div key={s.key} className="flex items-center gap-2">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold"
                style={{
                  background: step === s.key ? "var(--primary)" : currentStepIndex > i ? "var(--success)" : "var(--border)",
                  color: step === s.key || currentStepIndex > i ? "#fff" : "var(--text-muted)",
                }}
              >
                {currentStepIndex > i ? <Check size={16} /> : i + 1}
              </div>
              <span className="text-sm font-medium" style={{ color: step === s.key ? "var(--text)" : "var(--text-muted)" }}>{s.label}</span>
              {i < steps.length - 1 && <div className="w-12 h-px" style={{ background: "var(--border)" }} />}
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            {step === "contact" && (
              <form onSubmit={handleNext} className="card-base p-6 space-y-4">
                <h2 className="text-lg font-semibold mb-4">Contact Information</h2>
                <div>
                  <label className="text-sm font-medium mb-1 block">Email</label>
                  <input type="email" required placeholder="you@example.com" className="input-field" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-1 block">First Name</label>
                    <input type="text" required className="input-field" value={form.firstName} onChange={(e) => setForm({ ...form, firstName: e.target.value })} />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1 block">Last Name</label>
                    <input type="text" required className="input-field" value={form.lastName} onChange={(e) => setForm({ ...form, lastName: e.target.value })} />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium mb-1 block">Phone</label>
                  <input type="tel" required className="input-field" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                </div>
                <button type="submit" className="btn-primary w-full">Continue to Shipping <ArrowRight size={16} /></button>
              </form>
            )}

            {step === "address" && (
              <form onSubmit={handleNext} className="card-base p-6 space-y-4">
                <h2 className="text-lg font-semibold mb-4">Shipping Address</h2>
                <div>
                  <label className="text-sm font-medium mb-1 block">Address</label>
                  <input type="text" required className="input-field" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1 block">Apartment, suite, etc. (optional)</label>
                  <input type="text" className="input-field" value={form.apartment} onChange={(e) => setForm({ ...form, apartment: e.target.value })} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-1 block">City</label>
                    <input type="text" required className="input-field" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1 block">State</label>
                    <input type="text" required className="input-field" value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })} />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-1 block">ZIP Code</label>
                    <input type="text" required className="input-field" value={form.zip} onChange={(e) => setForm({ ...form, zip: e.target.value })} />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1 block">Country</label>
                    <select className="input-field" value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })}>
                      <option>United States</option>
                      <option>Canada</option>
                      <option>United Kingdom</option>
                      <option>Australia</option>
                    </select>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button type="button" onClick={() => setStep("contact")} className="btn-outline"><ArrowLeft size={16} /> Back</button>
                  <button type="submit" className="btn-primary flex-1">Continue to Payment <ArrowRight size={16} /></button>
                </div>
              </form>
            )}

            {step === "payment" && (
              <PaymentDetails
                value={payment}
                onChange={setPayment}
                onBack={() => setStep("address")}
                onContinue={() => setStep("review")}
              />
            )}

            {step === "review" && (
              <div className="card-base p-6 space-y-6">
                <h2 className="text-lg font-semibold">Review Your Order</h2>
                <div>
                  <h3 className="text-sm font-semibold mb-2" style={{ color: "var(--text-muted)" }}>Contact</h3>
                  <p className="text-sm">{form.email} • {form.phone}</p>
                  <p className="text-sm">{form.firstName} {form.lastName}</p>
                  <p className="text-sm">{form.address} {form.apartment}</p>
                  <p className="text-sm">{form.city}, {form.state} {form.zip}, {form.country}</p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold mb-2" style={{ color: "var(--text-muted)" }}>Items</h3>
                  <div className="space-y-2">
                    {items.map((item) => (
                      <div key={`${item.productId}-${item.variantId}`} className="flex justify-between text-sm">
                        <span>{item.title} ({item.variantTitle}) × {item.quantity}</span>
                        <span className="font-medium">{formatPrice(item.price * item.quantity)}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-sm font-semibold mb-2" style={{ color: "var(--text-muted)" }}>Payment</h3>
                  <PaymentIcons />
                  <p className="mt-3 text-sm font-medium">Card ending in {maskCardNumber(payment.cardNumber)}</p>
                  <p className="text-xs mt-2 flex items-center gap-1" style={{ color: "var(--text-muted)" }}>
                    Payment details are masked and not sent to the mock order API.
                  </p>
                </div>
                <div className="flex gap-2">
                  <button type="button" onClick={() => setStep("payment")} className="btn-outline"><ArrowLeft size={16} /> Back</button>
                  <button onClick={handlePlaceOrder} className="btn-accent flex-1" disabled={placingOrder}>
                    {placingOrder ? "Placing Order..." : `Place Order — ${formatPrice(total)}`}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Summary */}
          <div className="md:col-span-1">
            <div className="card-base p-6 sticky top-24">
              <h2 className="text-sm font-semibold mb-4">Order Summary</h2>
              <div className="space-y-2 mb-4 max-h-48 overflow-y-auto">
                {items.map((item) => (
                  <div key={`${item.productId}-${item.variantId}`} className="flex justify-between text-xs">
                    <span className="truncate flex-1 mr-2">{item.title} × {item.quantity}</span>
                    <span>{formatPrice(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>
              <div className="space-y-2 border-t pt-4" style={{ borderColor: "var(--border)" }}>
                <div className="flex justify-between text-sm"><span style={{ color: "var(--text-muted)" }}>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
                <div className="flex justify-between text-sm"><span style={{ color: "var(--text-muted)" }}>Shipping</span><span>{shipping === 0 ? "FREE" : formatPrice(shipping)}</span></div>
                <div className="flex justify-between text-sm"><span style={{ color: "var(--text-muted)" }}>Tax</span><span>{formatPrice(tax)}</span></div>
              </div>
              <div className="border-t pt-4 mt-4" style={{ borderColor: "var(--border)" }}>
                <div className="flex justify-between font-bold text-lg"><span>Total</span><span>{formatPrice(total)}</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
