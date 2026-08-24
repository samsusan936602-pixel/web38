# Voyageer Mock Account Center Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Deliver a polished, functional mock account center that uses a single replaceable browser-session boundary today and can later be switched to cookie-backed API authentication without rewriting the UI.

**Architecture:** Keep the existing mock login API intact. Introduce a small `src/lib/auth/session.ts` adapter that owns the temporary `localStorage` representation and emits a browser event when the session changes. The account page and Header consume that adapter; login and registration save the mock session through it and redirect to `/account`. The visual account center is a presentational component, so it can later consume the real user/order/address API without changing route behavior.

**Tech Stack:** Next.js 16 App Router, React client components, TypeScript, Tailwind CSS, Lucide icons, Zustand (existing toast store), Vitest + React Testing Library, Playwright for browser verification.

**Repository note:** This workspace has no initial Git commit and all files are currently untracked. Do not stage or create a broad repository commit as part of this work.

---

### Task 1: Add a replaceable mock-session adapter

**Files:**
- Create: `src/lib/auth/session.test.ts`
- Create: `src/lib/auth/session.ts`

**Step 1: Write failing adapter tests**

Cover reading a valid saved session, malformed user JSON, and clearing a session. Assert a named session-change browser event is emitted on save and clear.

**Step 2: Run the focused test to verify it fails**

Run: `npm test -- --run src/lib/auth/session.test.ts`

Expected: FAIL because the session adapter does not exist yet.

**Step 3: Implement the minimal adapter**

Create typed `AuthUser` and `AuthSession` models, `getSession`, `saveSession`, `clearSession`, and `SESSION_CHANGE_EVENT`. Keep the existing `voyageer_user` and `voyageer_token` keys as the adapter's internal compatibility detail.

**Step 4: Run the focused test to verify it passes**

Run: `npm test -- --run src/lib/auth/session.test.ts`

Expected: PASS.

### Task 2: Build the account-center presentation and route gate

**Files:**
- Create: `src/components/account/AccountCenter.test.tsx`
- Create: `src/components/account/AccountCenter.tsx`
- Create: `src/app/account/page.tsx`

**Step 1: Write failing presentation tests**

Test that a signed-in session renders the personalized account heading, two realistic order summaries, default address, and a working sign-out control. Test that no session renders a clear sign-in call to action instead.

**Step 2: Run the focused test to verify it fails**

Run: `npm test -- --run src/components/account/AccountCenter.test.tsx`

Expected: FAIL because the component does not exist yet.

**Step 3: Implement the presentational component**

Use the established Voyageer cards, restrained warm palette, existing spacing utilities, and responsive grids. Render static mock orders and a default address only as UI data, clearly contained inside the component so an API response can replace it later. Make sign out invoke a provided callback.

**Step 4: Implement the route controller**

Use a client route component that loads the adapter session after hydration, listens for storage/session-change events, passes the session to `AccountCenter`, and clears it on sign out. Do not introduce a new auth store.

**Step 5: Run the focused test to verify it passes**

Run: `npm test -- --run src/components/account/AccountCenter.test.tsx`

Expected: PASS.

### Task 3: Connect Header and auth forms to the session boundary

**Files:**
- Modify: `src/components/layout/Header.test.tsx`
- Modify: `src/components/layout/Header.tsx`
- Create: `src/app/auth/login/page.test.tsx`
- Create: `src/app/auth/register/page.test.tsx`
- Modify: `src/app/auth/login/page.tsx`
- Modify: `src/app/auth/register/page.tsx`

**Step 1: Extend the Header test first**

Add coverage that a stored mock session changes the account entry to `我的账户` and `/account`, while an anonymous visitor still sees `登录 / 我的账户` and `/auth/login`.

**Step 2: Run the Header test to verify it fails**

Run: `npm test -- --run src/components/layout/Header.test.tsx`

Expected: FAIL because Header currently hard-codes the anonymous link.

**Step 3: Implement Header state synchronization**

Read the session through the adapter after hydration and subscribe to both the browser storage event and the adapter event. Use the session value to choose label and destination for the existing desktop and mobile account entries.

**Step 4: Write failing auth-form redirect tests**

Mock the authentication response and App Router. Assert that each successful form submission saves the returned session through the adapter and calls `router.replace('/account')`.

**Step 5: Run the focused auth tests to verify they fail**

Run: `npm test -- --run src/app/auth/login/page.test.tsx src/app/auth/register/page.test.tsx`

Expected: FAIL because the forms currently write directly to browser storage and do not redirect.

**Step 6: Route login and registration through the adapter**

After successful mock API responses, save through `saveSession` and use Next.js App Router navigation to replace the current page with `/account`. Preserve existing validation, loading, toast, and error behavior.

**Step 7: Run focused tests**

Run: `npm test -- --run src/components/layout/Header.test.tsx src/lib/auth/session.test.ts src/components/account/AccountCenter.test.tsx`

Expected: PASS.

### Task 4: Verify the complete mock-account journey

**Files:**
- Verify only; do not make unrelated edits.

**Step 1: Run the project test and lint commands**

Run the repository's existing test command and `npm run lint` (or its project-equivalent script).

**Step 2: Run a production build**

Run: `npm run build`

Expected: successful Next.js build with the account route included.

**Step 3: Browser-check core flows**

Start the app and verify at desktop and mobile widths: anonymous Header route, mock login redirect to `/account`, personalized account content, sign out returning to sign-in prompt, and no console errors.

**Step 4: Capture visual evidence**

Capture account-center screenshots at desktop and mobile viewports and review for overflow, clipped cards, or spacing regressions.
