export type AuthUser = {
  id: string;
  name: string;
  email: string;
};

export type AuthSession = {
  token: string;
  user: AuthUser;
};

const USER_KEY = "voyageer_user";
const TOKEN_KEY = "voyageer_token";

export const SESSION_CHANGE_EVENT = "voyageer-session-change";

let lastToken: string | null | undefined;
let lastRawUser: string | null | undefined;
let lastSession: AuthSession | null = null;

function isAuthUser(value: unknown): value is AuthUser {
  if (!value || typeof value !== "object") return false;

  const user = value as Record<string, unknown>;
  return (
    typeof user.id === "string" &&
    typeof user.name === "string" &&
    typeof user.email === "string"
  );
}

function announceSessionChange() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(SESSION_CHANGE_EVENT));
  }
}

// This is the only temporary local-storage auth boundary. Replace its internals
// with cookie-backed API calls when the real backend is connected.
export function getSession(): AuthSession | null {
  if (typeof window === "undefined") return null;

  const token = localStorage.getItem(TOKEN_KEY);
  const rawUser = localStorage.getItem(USER_KEY);

  if (token === lastToken && rawUser === lastRawUser) return lastSession;

  lastToken = token;
  lastRawUser = rawUser;

  if (!token || !rawUser) {
    lastSession = null;
    return lastSession;
  }

  try {
    const user: unknown = JSON.parse(rawUser);
    lastSession = isAuthUser(user) ? { token, user } : null;
    return lastSession;
  } catch {
    lastSession = null;
    return lastSession;
  }
}

export function saveSession(session: AuthSession) {
  if (typeof window === "undefined") return;

  localStorage.setItem(TOKEN_KEY, session.token);
  localStorage.setItem(USER_KEY, JSON.stringify(session.user));
  announceSessionChange();
}

export function clearSession() {
  if (typeof window === "undefined") return;

  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
  announceSessionChange();
}
