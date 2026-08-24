import { fireEvent, render, screen } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import AccountCenter from "./AccountCenter";

const session = {
  token: "mock-token",
  user: { id: "user_1", name: "avery", email: "avery@example.com" },
};

test("shows an account overview for a signed-in customer", () => {
  const onSignOut = vi.fn();
  render(<AccountCenter session={session} onSignOut={onSignOut} />);

  expect(screen.getByRole("heading", { name: "Welcome back, Avery" })).toBeInTheDocument();
  expect(screen.getByText("#VY-10482")).toBeInTheDocument();
  expect(screen.getByText("#VY-10391")).toBeInTheDocument();
  expect(screen.getByText("Default address")).toBeInTheDocument();

  fireEvent.click(screen.getByRole("button", { name: "Sign out" }));
  expect(onSignOut).toHaveBeenCalledTimes(1);
});

test("guides an anonymous visitor to sign in", () => {
  render(<AccountCenter session={null} onSignOut={vi.fn()} />);

  expect(screen.getByRole("heading", { name: "Sign in to view your account" })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Sign in" })).toHaveAttribute("href", "/auth/login");
});
