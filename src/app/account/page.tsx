"use client";

import { useSyncExternalStore } from "react";
import AccountCenter from "@/components/account/AccountCenter";
import {
  clearSession,
  getSession,
  SESSION_CHANGE_EVENT,
} from "@/lib/auth/session";

function subscribeToSession(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(SESSION_CHANGE_EVENT, onStoreChange);

  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(SESSION_CHANGE_EVENT, onStoreChange);
  };
}

function getServerSession() {
  return null;
}

export default function AccountPage() {
  const session = useSyncExternalStore(subscribeToSession, getSession, getServerSession);

  return <AccountCenter session={session} onSignOut={clearSession} />;
}
