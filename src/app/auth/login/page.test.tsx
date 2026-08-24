import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";

const { replaceMock } = vi.hoisted(() => ({ replaceMock: vi.fn() }));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace: replaceMock }),
}));

import LoginPage from "./page";

afterEach(() => {
  cleanup();
  localStorage.clear();
  replaceMock.mockReset();
  vi.unstubAllGlobals();
});

test("saves the successful login session and opens the account center", async () => {
  vi.stubGlobal(
    "fetch",
    vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        token: "mock-token",
        user: { id: "user_1", name: "Avery Morgan", email: "avery@example.com" },
      }),
    }),
  );

  render(<LoginPage />);
  fireEvent.change(screen.getByPlaceholderText("you@example.com"), { target: { value: "avery@example.com" } });
  fireEvent.change(screen.getByPlaceholderText("••••••••"), { target: { value: "packing-list" } });
  fireEvent.click(screen.getByRole("button", { name: "Sign In" }));

  await waitFor(() => {
    expect(localStorage.getItem("voyageer_token")).toBe("mock-token");
    expect(replaceMock).toHaveBeenCalledWith("/account");
  });
});
