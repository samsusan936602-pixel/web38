import type { IconType } from "react-icons";
import {
  FaApplePay,
  FaCcAmex,
  FaCcDiscover,
  FaCcMastercard,
  FaCcPaypal,
  FaCcVisa,
  FaGooglePay,
} from "react-icons/fa6";

const paymentMethods: Array<{ label: string; id: string; icon: IconType }> = [
  { id: "visa", label: "Visa", icon: FaCcVisa },
  { id: "mastercard", label: "Mastercard", icon: FaCcMastercard },
  { id: "amex", label: "American Express", icon: FaCcAmex },
  { id: "paypal", label: "PayPal", icon: FaCcPaypal },
  { id: "applepay", label: "Apple Pay", icon: FaApplePay },
  { id: "googlepay", label: "Google Pay", icon: FaGooglePay },
  { id: "discover", label: "Discover", icon: FaCcDiscover },
];

export default function PaymentIcons() {
  return (
    <div
      className="flex flex-wrap items-center justify-center gap-1 sm:gap-2"
      role="list"
      aria-label="Accepted payment methods"
    >
      {paymentMethods.map(({ icon: Icon, id, label }) => (
        <span
          key={id}
          role="listitem"
          aria-label={label}
          data-testid={`payment-${id}`}
          className="payment-icon-card inline-flex h-7 w-10 items-center justify-center rounded-md border border-[#E5E0D8] bg-white px-1 text-[#1A3C34] shadow-[0_1px_2px_rgba(15,31,28,0.08)] sm:h-8 sm:w-12 sm:px-1.5"
        >
          <Icon aria-hidden="true" size={22} />
        </span>
      ))}
    </div>
  );
}
