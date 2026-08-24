"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { useToastStore } from "@/lib/store";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [loading, setLoading] = useState(false);
  const addToast = useToastStore((s) => s.addToast);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        addToast(data.error || "Failed to send message", "error");
      } else {
        addToast(data.message || "Message sent! We'll get back to you within 24 hours.");
        setForm({ name: "", email: "", subject: "", message: "" });
      }
    } catch {
      addToast("Network error. Please try again.", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card-base p-8 space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-sm font-medium mb-1 block">Name</label>
          <input type="text" required className="input-field" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        </div>
        <div>
          <label className="text-sm font-medium mb-1 block">Email</label>
          <input type="email" required className="input-field" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        </div>
      </div>
      <div>
        <label className="text-sm font-medium mb-1 block">Subject</label>
        <input type="text" required className="input-field" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} />
      </div>
      <div>
        <label className="text-sm font-medium mb-1 block">Message</label>
        <textarea required rows={5} className="input-field" style={{ resize: "vertical" }} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
      </div>
      <button type="submit" className="btn-primary w-full" disabled={loading}>
        <Send size={16} /> {loading ? "Sending..." : "Send Message"}
      </button>
      <p className="text-xs text-center" style={{ color: "var(--text-muted)" }}>
        We typically respond within 24 hours during business days.
      </p>
    </form>
  );
}
