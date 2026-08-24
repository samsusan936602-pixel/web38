"use client";

import { ArrowLeft, ArrowRight, Lock } from "lucide-react";
import PaymentIcons from "@/components/payment/PaymentIcons";

export type MockPaymentDetails = {
  cardholderName: string;
  cardNumber: string;
  expiry: string;
  securityCode: string;
};

type PaymentDetailsProps = {
  value: MockPaymentDetails;
  onChange: (payment: MockPaymentDetails) => void;
  onBack: () => void;
  onContinue: (payment: MockPaymentDetails) => void;
};

export const emptyMockPaymentDetails: MockPaymentDetails = {
  cardholderName: "",
  cardNumber: "",
  expiry: "",
  securityCode: "",
};

export default function PaymentDetails({ value, onChange, onBack, onContinue }: PaymentDetailsProps) {
  return (
    <form
      className="card-base p-6 space-y-5"
      onSubmit={(event) => {
        event.preventDefault();
        onContinue(value);
      }}
    >
      <div>
        <h2 className="text-lg font-semibold">Payment details</h2>
        <p className="mt-1 text-sm" style={{ color: "var(--text-muted)" }}>
          Mock payment form — real card processing will be secured by Stripe.
        </p>
      </div>

      <PaymentIcons />

      <div>
        <label htmlFor="cardholderName" className="mb-1 block text-sm font-medium">Name on card</label>
        <input
          id="cardholderName"
          type="text"
          required
          autoComplete="cc-name"
          className="input-field"
          value={value.cardholderName}
          onChange={(event) => onChange({ ...value, cardholderName: event.target.value })}
        />
      </div>

      <div>
        <label htmlFor="cardNumber" className="mb-1 block text-sm font-medium">Card number</label>
        <input
          id="cardNumber"
          type="text"
          required
          inputMode="numeric"
          autoComplete="cc-number"
          maxLength={19}
          placeholder="4242 4242 4242 4242"
          className="input-field"
          value={value.cardNumber}
          onChange={(event) => onChange({ ...value, cardNumber: event.target.value })}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="expiry" className="mb-1 block text-sm font-medium">Expiry date</label>
          <input
            id="expiry"
            type="text"
            required
            inputMode="numeric"
            autoComplete="cc-exp"
            maxLength={5}
            placeholder="MM/YY"
            className="input-field"
            value={value.expiry}
            onChange={(event) => onChange({ ...value, expiry: event.target.value })}
          />
        </div>
        <div>
          <label htmlFor="securityCode" className="mb-1 block text-sm font-medium">Security code</label>
          <input
            id="securityCode"
            type="text"
            required
            inputMode="numeric"
            autoComplete="cc-csc"
            maxLength={4}
            placeholder="CVV"
            className="input-field"
            value={value.securityCode}
            onChange={(event) => onChange({ ...value, securityCode: event.target.value })}
          />
        </div>
      </div>

      <p className="flex items-center gap-1 text-xs" style={{ color: "var(--text-muted)" }}>
        <Lock size={12} aria-hidden="true" />
        Payment details stay in this page only and are not sent to our mock order API.
      </p>

      <div className="flex gap-2">
        <button type="button" onClick={onBack} className="btn-outline">
          <ArrowLeft size={16} aria-hidden="true" /> Back
        </button>
        <button type="submit" className="btn-primary flex-1">
          Continue to Review <ArrowRight size={16} aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}
