"use client";

import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  LogOut,
  MapPin,
  Package,
  Settings,
  User,
} from "lucide-react";
import type { AuthSession } from "@/lib/auth/session";
import { formatPrice } from "@/lib/utils";

type AccountCenterProps = {
  session: AuthSession | null;
  onSignOut: () => void;
};

const recentOrders = [
  {
    id: "#VY-10482",
    date: "August 2, 2026",
    items: "2 travel organizers",
    status: "Delivered",
    total: 129.98,
  },
  {
    id: "#VY-10391",
    date: "July 18, 2026",
    items: "1 packing cube set",
    status: "In transit",
    total: 54.99,
  },
];

function AnonymousAccount() {
  return (
    <main className="section-padding">
      <div className="container-max max-w-xl">
        <section className="card-base p-8 text-center sm:p-12">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[var(--cream)] text-[var(--primary)]">
            <User size={25} aria-hidden="true" />
          </div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--primary)]">
            Voyageer account
          </p>
          <h1 className="text-3xl font-bold text-[var(--primary)]">Sign in to view your account</h1>
          <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-[var(--text-muted)]">
            Track orders, keep your delivery details close, and make the next trip easier to pack for.
          </p>
          <Link href="/auth/login" className="btn-primary mt-7 inline-flex items-center gap-2">
            Sign in <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </section>
      </div>
    </main>
  );
}

export default function AccountCenter({ session, onSignOut }: AccountCenterProps) {
  if (!session) return <AnonymousAccount />;

  const displayName = session.user.name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((namePart) => `${namePart[0].toUpperCase()}${namePart.slice(1)}`)
    .join(" ");
  const firstName = displayName.split(/\s+/)[0] || "Traveler";

  return (
    <main className="section-padding bg-[var(--cream)]">
      <div className="container-max">
        <section className="overflow-hidden rounded-3xl bg-[var(--primary)] px-6 py-8 text-white shadow-[0_24px_60px_rgba(15,42,35,0.18)] sm:px-10 sm:py-10">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-white/65">Your Voyageer account</p>
              <h1 className="text-3xl font-bold sm:text-4xl">Welcome back, {firstName}</h1>
              <p className="mt-3 max-w-xl text-sm leading-6 text-white/75">
                Your travel essentials, order updates, and details are all in one calm place.
              </p>
            </div>
            <button
              type="button"
              onClick={onSignOut}
              className="inline-flex w-fit items-center gap-2 rounded-full border border-white/25 px-4 py-2 text-sm font-semibold transition-colors hover:bg-white/10"
            >
              <LogOut size={16} aria-hidden="true" />
              Sign out
            </button>
          </div>
        </section>

        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          <section className="card-base p-6 lg:col-span-2" aria-labelledby="orders-heading">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">Order activity</p>
                <h2 id="orders-heading" className="mt-2 text-2xl font-bold text-[var(--primary)]">Recent orders</h2>
              </div>
              <Link href="/shop" className="hidden items-center gap-1 text-sm font-semibold text-[var(--primary)] hover:underline sm:inline-flex">
                Shop again <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-5 divide-y divide-[var(--border-light)]">
              {recentOrders.map((order) => (
                <article key={order.id} className="grid gap-3 py-5 first:pt-0 sm:grid-cols-[1fr_auto] sm:items-center">
                  <div className="flex gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--cream)] text-[var(--primary)]">
                      <Package size={19} aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-semibold text-[var(--primary)]">{order.id}</p>
                      <p className="mt-1 text-sm text-[var(--text-muted)]">{order.date} · {order.items}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-4 pl-[3.25rem] sm:block sm:pl-0 sm:text-right">
                    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--success)]">
                      <CheckCircle2 size={15} aria-hidden="true" />
                      {order.status}
                    </span>
                    <p className="mt-0 text-sm font-semibold text-[var(--text)] sm:mt-1">{formatPrice(order.total)}</p>
                  </div>
                </article>
              ))}
            </div>

            <Link href="/shop" className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-[var(--primary)] hover:underline sm:hidden">
              Shop again <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </section>

          <aside className="space-y-6">
            <section className="card-base p-6" aria-labelledby="address-heading">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--cream)] text-[var(--primary)]">
                  <MapPin size={19} aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">Delivery</p>
                  <h2 id="address-heading" className="mt-1 text-lg font-bold text-[var(--primary)]">Default address</h2>
                </div>
              </div>
              <address className="mt-5 not-italic text-sm leading-6 text-[var(--text-muted)]">
                {displayName || "Traveler"}<br />
                48 Harbor Lane<br />
                Portland, OR 97205<br />
                United States
              </address>
            </section>

            <section className="rounded-2xl border border-[var(--border)] bg-white p-6" aria-labelledby="settings-heading">
              <Settings size={20} className="text-[var(--primary)]" aria-hidden="true" />
              <h2 id="settings-heading" className="mt-4 text-lg font-bold text-[var(--primary)]">Account settings</h2>
              <p className="mt-2 text-sm leading-6 text-[var(--text-muted)]">
                Profile and address editing will connect here when the secure account API is enabled.
              </p>
            </section>
          </aside>
        </div>
      </div>
    </main>
  );
}
