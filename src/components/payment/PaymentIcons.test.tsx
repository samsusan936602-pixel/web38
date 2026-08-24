import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import PaymentIcons from "./PaymentIcons";

const methods = [
  ["visa", "Visa"],
  ["mastercard", "Mastercard"],
  ["amex", "American Express"],
  ["paypal", "PayPal"],
  ["applepay", "Apple Pay"],
  ["googlepay", "Google Pay"],
  ["discover", "Discover"],
] as const;

test("renders each accepted payment method in a uniform accessible card", () => {
  render(<PaymentIcons />);
  const list = screen.getByRole("list", { name: "Accepted payment methods" });
  expect(list).toBeInTheDocument();
  expect(list).toHaveClass("gap-1", "sm:gap-2", "justify-center");

  for (const [id, label] of methods) {
    const card = screen.getByTestId(`payment-${id}`);
    expect(card).toHaveAttribute("aria-label", label);
    expect(card).toHaveClass("payment-icon-card");
    expect(card).toHaveClass("h-7", "w-10", "sm:h-8", "sm:w-12");
  }
});
