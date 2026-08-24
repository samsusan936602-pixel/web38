# Checkout Payment Form Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a safe English-language mock payment form to checkout without collecting or posting real card data.

**Architecture:** Extract the payment step into a focused client component with controlled card fields and an `onContinue` callback. The checkout route retains its existing mock order request shape; it receives only items, contact, and shipping address. A local payment summary is rendered in Review with a masked final four digits.

**Tech Stack:** Next.js 16 App Router, React 19, TypeScript, Tailwind CSS, Lucide icons, Vitest, React Testing Library.

---

### Task 1: Create the payment-step component through TDD

**Files:**
- Create: `src/components/checkout/PaymentDetails.test.tsx`
- Create: `src/components/checkout/PaymentDetails.tsx`

- [ ] **Step 1: Write the failing test**

```tsx
function PaymentHarness({ onContinue }: { onContinue: (payment: MockPaymentDetails) => void }) {
  const [payment, setPayment] = useState(emptyMockPaymentDetails);
  return <PaymentDetails value={payment} onChange={setPayment} onBack={vi.fn()} onContinue={onContinue} />;
}

test("submits cardholder, card number, expiry and security code to the checkout controller", () => {
  const onContinue = vi.fn();
  render(<PaymentHarness onContinue={onContinue} />);
  fireEvent.change(screen.getByLabelText("Name on card"), { target: { value: "Avery Morgan" } });
  fireEvent.change(screen.getByLabelText("Card number"), { target: { value: "4242 4242 4242 4242" } });
  fireEvent.change(screen.getByLabelText("Expiry date"), { target: { value: "12/30" } });
  fireEvent.change(screen.getByLabelText("Security code"), { target: { value: "123" } });
  fireEvent.click(screen.getByRole("button", { name: "Continue to Review" }));
  expect(onContinue).toHaveBeenCalledWith({ cardholderName: "Avery Morgan", cardNumber: "4242 4242 4242 4242", expiry: "12/30", securityCode: "123" });
});
```

- [ ] **Step 2: Run the test and verify it fails**

Run: `npm test -- --run src/components/checkout/PaymentDetails.test.tsx`

Expected: FAIL because `PaymentDetails` does not exist.

- [ ] **Step 3: Implement the minimal component**

```tsx
export type MockPaymentDetails = {
  cardholderName: string;
  cardNumber: string;
  expiry: string;
  securityCode: string;
};

export const emptyMockPaymentDetails: MockPaymentDetails = { cardholderName: "", cardNumber: "", expiry: "", securityCode: "" };

export default function PaymentDetails({ value, onChange, onBack, onContinue }: Props) {
  return <form onSubmit={(event) => { event.preventDefault(); onContinue(value); }}>...</form>;
}
```

Render English labels, `required` inputs, semantic auto-complete hints, card logos, a mock-payment notice, lock note, and Back/Continue controls. Do not add payment values to browser storage or network code.

- [ ] **Step 4: Run the focused test and verify it passes**

Run: `npm test -- --run src/components/checkout/PaymentDetails.test.tsx`

Expected: PASS.

### Task 2: Wire payment into checkout and retain only a masked review summary

**Files:**
- Create: `src/lib/checkout/payment.test.ts`
- Create: `src/lib/checkout/payment.ts`
- Modify: `src/app/checkout/page.tsx`

- [ ] **Step 1: Write failing masking tests**

```ts
test("masks every card digit except the final four", () => {
  expect(maskCardNumber("4242 4242 4242 4242")).toBe("•••• 4242");
});

test("does not expose an incomplete card number", () => {
  expect(maskCardNumber("4242")).toBe("••••");
});
```

- [ ] **Step 2: Run the test and verify it fails**

Run: `npm test -- --run src/lib/checkout/payment.test.ts`

Expected: FAIL because `maskCardNumber` does not exist.

- [ ] **Step 3: Implement the masking helper**

```ts
export function maskCardNumber(cardNumber: string) {
  const digits = cardNumber.replace(/\D/g, "");
  return digits.length >= 12 ? `•••• ${digits.slice(-4)}` : "••••";
}
```

- [ ] **Step 4: Add the `payment` checkout step**

Import `PaymentDetails`, `emptyMockPaymentDetails`, and `maskCardNumber`. Add `payment` to the step union and progress labels. Store `payment` in checkout state only while the checkout page is open; this preserves values when a customer goes back to Shipping. Render `PaymentDetails` between address and review, pass the controlled payment value/change handler plus its Back action, and change Review’s Payment section to show `Card ending in {maskCardNumber(payment.cardNumber)}` plus the existing icon and secure-payment note. Leave the `/api/checkout` request body unchanged.

- [ ] **Step 5: Run focused tests and verify they pass**

Run: `npm test -- --run src/components/checkout/PaymentDetails.test.tsx src/lib/checkout/payment.test.ts`

Expected: PASS.

### Task 3: Make account navigation English and verify the customer path

**Files:**
- Modify: `src/components/layout/Header.test.tsx`
- Modify: `src/components/layout/Header.tsx`

- [ ] **Step 1: Update Header expectations first**

Replace `登录 / 我的账户` with `Sign in / My account` and `我的账户` with `My account` in anonymous and signed-in tests.

- [ ] **Step 2: Run Header tests and verify they fail**

Run: `npm test -- --run src/components/layout/Header.test.tsx`

Expected: FAIL because production labels remain Chinese.

- [ ] **Step 3: Replace Header labels**

```ts
const accountLabel = session ? "My account" : "Sign in / My account";
```

- [ ] **Step 4: Run all related tests and verification**

Run: `npm test`

Run: `npx eslint src/app/checkout/page.tsx src/components/checkout/PaymentDetails.tsx src/lib/checkout/payment.ts src/components/layout/Header.tsx`

Run: `npm run build`

Expected: tests pass, changed-file lint has no errors, and Next.js production build succeeds with `/checkout` and `/account` routes.

- [ ] **Step 5: Browser-check the flow**

At desktop and 390px widths, add an item to cart, complete Contact → Shipping → Payment → Review using mock card data, verify the review is masked, and inspect the checkout request to confirm it contains no card fields.
