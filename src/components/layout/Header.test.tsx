import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import Header from "./Header";

afterEach(() => {
  localStorage.clear();
  cleanup();
});

test("provides a login and account entry in the header", () => {
  render(<Header />);

  const accountLink = screen.getByRole("link", { name: "Sign in / My account" });
  expect(accountLink).toHaveAttribute("href", "/auth/login");
});

test("includes the login and account entry in the mobile menu", () => {
  render(<Header />);

  fireEvent.click(screen.getByRole("button", { name: "Menu" }));
  const accountLinks = screen.getAllByRole("link", { name: "Sign in / My account" });
  expect(accountLinks).toHaveLength(2);
  expect(accountLinks[1]).toHaveAttribute("href", "/auth/login");
});

test("routes a signed-in customer to their account", async () => {
  localStorage.setItem("voyageer_token", "mock-token");
  localStorage.setItem(
    "voyageer_user",
    JSON.stringify({ id: "user_1", name: "Avery Morgan", email: "avery@example.com" }),
  );

  render(<Header />);

  await waitFor(() => {
    expect(screen.getByRole("link", { name: "My account" })).toHaveAttribute("href", "/account");
  });
});
