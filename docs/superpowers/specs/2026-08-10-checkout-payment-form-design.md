# Checkout Payment Form Design

## Goal

Make payment details visible and usable in the mock checkout while keeping all customer-facing copy in English and avoiding the collection or transmission of real payment-card data.

## Scope

- Add a `Payment` step between `Shipping` and `Review`.
- Render a credit/debit card form with cardholder name, card number, expiry date, and security code fields.
- Treat fields as browser-only mock state: never include card values in the `/api/checkout` request and never persist them.
- Validate that all mock-payment fields are present before allowing the customer to continue to review.
- In Review, show only a masked card summary, never the full number or security code.
- Change Header account labels from Chinese to English: anonymous `Sign in / My account`; signed-in `My account`.

## UX and Data Flow

The checkout sequence becomes Contact → Shipping → Payment → Review. The Payment card uses the existing card surface, input styles, payment logos, and lock treatment. A short line explains that it is a mock checkout and that real payment processing will be connected through Stripe later. On successful validation, only a masked number, such as `•••• 4242`, is carried to Review. The order API payload remains unchanged, so this UI cannot accidentally receive card data.

## Error Handling and Accessibility

Native required inputs provide clear field validation. Inputs have explicit labels, appropriate `autoComplete` attributes, numeric entry hints where appropriate, and a `maxLength` matching the display format. The back button preserves entered mock values. All copy, including account navigation labels, is English.

## Acceptance Criteria

1. Checkout includes a visible Payment step and card input fields.
2. Valid mock card fields advance to Review; incomplete fields do not.
3. Review shows a masked payment summary only.
4. The checkout API request contains no card number, expiry, CVV, or cardholder name.
5. Header has no Chinese user-facing content.
6. Unit tests, targeted lint, production build, and a browser checkout flow pass.
