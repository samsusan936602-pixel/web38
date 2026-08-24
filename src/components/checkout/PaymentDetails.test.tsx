import { useState } from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import PaymentDetails, {
  emptyMockPaymentDetails,
  type MockPaymentDetails,
} from "./PaymentDetails";

function PaymentHarness({ onContinue }: { onContinue: (payment: MockPaymentDetails) => void }) {
  const [payment, setPayment] = useState(emptyMockPaymentDetails);

  return (
    <PaymentDetails
      value={payment}
      onChange={setPayment}
      onBack={vi.fn()}
      onContinue={onContinue}
    />
  );
}

test("submits cardholder, card number, expiry and security code to the checkout controller", () => {
  const onContinue = vi.fn();
  render(<PaymentHarness onContinue={onContinue} />);

  fireEvent.change(screen.getByLabelText("Name on card"), { target: { value: "Avery Morgan" } });
  fireEvent.change(screen.getByLabelText("Card number"), { target: { value: "4242 4242 4242 4242" } });
  fireEvent.change(screen.getByLabelText("Expiry date"), { target: { value: "12/30" } });
  fireEvent.change(screen.getByLabelText("Security code"), { target: { value: "123" } });
  fireEvent.click(screen.getByRole("button", { name: "Continue to Review" }));

  expect(onContinue).toHaveBeenCalledWith({
    cardholderName: "Avery Morgan",
    cardNumber: "4242 4242 4242 4242",
    expiry: "12/30",
    securityCode: "123",
  });
});
