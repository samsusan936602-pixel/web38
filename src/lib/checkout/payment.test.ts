import { expect, test } from "vitest";
import { maskCardNumber } from "./payment";

test("masks every card digit except the final four", () => {
  expect(maskCardNumber("4242 4242 4242 4242")).toBe("•••• 4242");
});

test("does not expose an incomplete card number", () => {
  expect(maskCardNumber("4242")).toBe("••••");
});
