import { Suspense } from "react";
import ConfirmationContent from "@/components/ui/ConfirmationContent";

export const metadata = {
  title: "Order Confirmed",
  description: "Your order has been confirmed.",
};

export default function ConfirmationPage() {
  return (
    <div className="section-padding">
      <Suspense fallback={<div className="container-max text-center py-20" style={{ color: "var(--text-muted)" }}>Loading...</div>}>
        <ConfirmationContent />
      </Suspense>
    </div>
  );
}
