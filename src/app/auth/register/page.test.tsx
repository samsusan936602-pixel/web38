import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";

const { replaceMock } = vi.hoisted(() => ({ replaceMock: vi.fn() }));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace: replaceMock }),
}));

import RegisterPage from "./page";

afterEach(() => {
  cleanup();
  localStorage.clear();
  replaceMock.mockReset();
  vi.unstubAllGlobals();
});

test("saves the successful registration session and opens the account center", async () => {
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

  render(<RegisterPage />);
  fireEvent.change(screen.getByPlaceholderText("John Doe"), { target: { value: "Avery Morgan" } });
  fireEvent.change(screen.getByPlaceholderText("you@example.com"), { target: { value: "avery@example.com" } });
  fireEvent.change(screen.getByPlaceholderText("At least 8 characters"), { target: { value: "packing-list" } });
  fireEvent.change(screen.getByPlaceholderText("Re-enter password"), { target: { value: "packing-list" } });
  fireEvent.click(screen.getByRole("button", { name: "Create Account" }));

  await waitFor(() => {
    expect(localStorage.getItem("voyageer_token")).toBe("mock-token");
    expect(replaceMock).toHaveBeenCalledWith("/account");
  });
});
