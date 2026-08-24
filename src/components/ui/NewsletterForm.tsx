"use client";

import { useState } from "react";
import { useToastStore } from "@/lib/store";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const addToast = useToastStore((s) => s.addToast);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) {
        addToast(data.error || "Subscription failed", "error");
      } else {
        addToast(data.message || "Subscribed! Check your inbox for confirmation.");
        setEmail("");
      }
    } catch {
      addToast("Network error. Please try again.", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" onSubmit={handleSubmit}>
      <input
        type="email"
        placeholder="Enter your email"
        className="flex-1 px-5 py-3 rounded-full text-sm bg-white/95 border-0"
        style={{ color: "var(--text)" }}
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <button type="submit" className="btn-accent px-8 py-3 text-sm font-bold whitespace-nowrap" disabled={loading}>
        {loading ? "..." : "Subscribe"}
      </button>
    </form>
  );
}
