"use client";

import { useToastStore } from "@/lib/store";
import { CheckCircle, AlertCircle, Info } from "lucide-react";

export default function ToastContainer() {
  const { toasts, removeToast } = useToastStore();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed top-4 left-1/2 -translate-x-1/2 z-[100] flex flex-col gap-2 items-center">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="toast-enter flex items-center gap-2 px-5 py-3 rounded-xl shadow-lg max-w-md"
          style={{
            background: "var(--surface)",
            border: `1px solid ${
              toast.type === "success"
                ? "var(--success)"
                : toast.type === "error"
                ? "var(--error)"
                : "var(--border)"
            }`,
          }}
          onClick={() => removeToast(toast.id)}
        >
          {toast.type === "success" && (
            <CheckCircle size={18} style={{ color: "var(--success)" }} />
          )}
          {toast.type === "error" && (
            <AlertCircle size={18} style={{ color: "var(--error)" }} />
          )}
          {toast.type === "info" && (
            <Info size={18} style={{ color: "var(--primary)" }} />
          )}
          <span className="text-sm font-medium">{toast.message}</span>
        </div>
      ))}
    </div>
  );
}
