import { afterEach, expect, test, vi } from "vitest";
import {
  clearSession,
  getSession,
  saveSession,
  SESSION_CHANGE_EVENT,
} from "./session";

afterEach(() => {
  localStorage.clear();
});

test("saves a readable mock session and announces the change", () => {
  const onSessionChange = vi.fn();
  window.addEventListener(SESSION_CHANGE_EVENT, onSessionChange);

  saveSession({
    token: "mock-token",
    user: { id: "user_1", name: "Avery Morgan", email: "avery@example.com" },
  });

  expect(getSession()).toEqual({
    token: "mock-token",
    user: { id: "user_1", name: "Avery Morgan", email: "avery@example.com" },
  });
  expect(onSessionChange).toHaveBeenCalledTimes(1);
  window.removeEventListener(SESSION_CHANGE_EVENT, onSessionChange);
});

test("returns a stable session snapshot until browser storage changes", () => {
  saveSession({
    token: "mock-token",
    user: { id: "user_1", name: "Avery Morgan", email: "avery@example.com" },
  });

  const firstSnapshot = getSession();
  const secondSnapshot = getSession();

  expect(secondSnapshot).toBe(firstSnapshot);
});

test("returns no session when stored user data is malformed", () => {
  localStorage.setItem("voyageer_token", "mock-token");
  localStorage.setItem("voyageer_user", "not-json");

  expect(getSession()).toBeNull();
});

test("clears the mock session and announces the change", () => {
  const onSessionChange = vi.fn();
  window.addEventListener(SESSION_CHANGE_EVENT, onSessionChange);
  localStorage.setItem("voyageer_token", "mock-token");
  localStorage.setItem("voyageer_user", JSON.stringify({ id: "user_1", name: "Avery Morgan", email: "avery@example.com" }));

  clearSession();

  expect(getSession()).toBeNull();
  expect(onSessionChange).toHaveBeenCalledTimes(1);
  window.removeEventListener(SESSION_CHANGE_EVENT, onSessionChange);
});
