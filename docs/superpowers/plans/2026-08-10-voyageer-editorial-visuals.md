# Voyageer Editorial Visuals Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox syntax for tracking.

**Goal:** Replace generic editorial photography with the approved Voyageer image set and render payment brands as consistent, accessible card badges.

**Architecture:** Local PNG source files remain in public/images/editorial; a Sharp script creates WebP delivery assets. Pages load them through a next/image wrapper, while PaymentIcons uses react-icons brand marks instead of hand-drawn SVGs.

**Tech Stack:** Next.js 16 App Router, React 19, TypeScript, Tailwind CSS v4, Vitest, React Testing Library, Sharp, react-icons.

---

### Task 1: Add focused test infrastructure

**Files:**
- Modify: package.json
- Modify: package-lock.json
- Create: vitest.config.mts
- Create: src/test/setup.ts

- [ ] **Step 1: Install the test dependencies**

Run:

~~~powershell
npm install --save-dev vitest@4.1.10 @testing-library/react@16.3.2 @testing-library/jest-dom@7.0.1 jsdom@30.0.1
~~~

- [ ] **Step 2: Add test scripts and configuration**

Add "test": "vitest run" and "test:watch": "vitest" to package.json’s existing scripts object.

Create vitest.config.mts:

~~~ts
import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

const srcDir = fileURLToPath(new URL("./src", import.meta.url));

export default defineConfig({
  resolve: { alias: { "@": srcDir } },
  test: {
    environment: "jsdom",
    include: ["src/**/*.test.{ts,tsx}"],
    setupFiles: ["./src/test/setup.ts"],
  },
});
~~~

Create src/test/setup.ts:

~~~ts
import "@testing-library/jest-dom/vitest";
~~~

- [ ] **Step 3: Verify the harness**

Run: npm test -- --passWithNoTests

Expected: exit code 0 with no test files found.

### Task 2: Build the reusable editorial image component with TDD

**Files:**
- Create: src/components/ui/EditorialImage.test.tsx
- Create: src/components/ui/EditorialImage.tsx

- [ ] **Step 1: Write the failing test**

Create src/components/ui/EditorialImage.test.tsx:

~~~tsx
import type { ComponentProps } from "react";
import { render, screen } from "@testing-library/react";
import { expect, test, vi } from "vitest";

vi.mock("next/image", () => ({
  default: ({ fill: _fill, preload: _preload, ...props }: ComponentProps<"img"> & { fill?: boolean; preload?: boolean }) => <img {...props} />,
}));

import EditorialImage from "./EditorialImage";

test("renders a responsive local editorial image", () => {
  render(
    <div className="relative h-60">
      <EditorialImage src="/images/editorial/hero-airport-departure.webp" alt="" preload sizes="100vw" />
    </div>
  );

  const image = screen.getByRole("presentation");
  expect(image).toHaveAttribute("src", "/images/editorial/hero-airport-departure.webp");
  expect(image).toHaveAttribute("sizes", "100vw");
  expect(image).toHaveClass("object-cover");
});
~~~

- [ ] **Step 2: Verify RED**

Run: npm test -- src/components/ui/EditorialImage.test.tsx

Expected: FAIL because EditorialImage does not exist.

- [ ] **Step 3: Implement the minimum component**

Create src/components/ui/EditorialImage.tsx:

~~~tsx
import Image from "next/image";

type EditorialImageProps = {
  src: string;
  alt: string;
  sizes: string;
  preload?: boolean;
  className?: string;
};

export default function EditorialImage({
  src,
  alt,
  sizes,
  preload = false,
  className = "object-cover",
}: EditorialImageProps) {
  return <Image src={src} alt={alt} fill preload={preload} sizes={sizes} className={className} />;
}
~~~

- [ ] **Step 4: Verify GREEN**

Run:

~~~powershell
npm test -- src/components/ui/EditorialImage.test.tsx
npm run lint
~~~

Expected: both commands exit 0.

### Task 3: Produce optimized WebP delivery assets

**Files:**
- Create: scripts/optimize-editorial-images.mjs
- Create: public/images/editorial/hero-airport-departure.webp
- Create: public/images/editorial/packing-guide-flat-lay.webp
- Create: public/images/editorial/brand-story-departure.webp
- Create: public/images/editorial/about-station-morning.webp

- [ ] **Step 1: Create the deterministic converter**

Run:

~~~powershell
npm install --save-dev sharp@0.35.3
~~~

Then create scripts/optimize-editorial-images.mjs:

~~~js
import sharp from "sharp";

const editorialDir = new URL("../public/images/editorial/", import.meta.url);
const names = [
  "hero-airport-departure",
  "packing-guide-flat-lay",
  "brand-story-departure",
  "about-station-morning",
];

await Promise.all(
  names.map((name) =>
    sharp(new URL(name + ".png", editorialDir))
      .webp({ quality: 82, effort: 6 })
      .toFile(new URL(name + ".webp", editorialDir))
  )
);
~~~

- [ ] **Step 2: Generate and check the delivery assets**

Run:

~~~powershell
node scripts/optimize-editorial-images.mjs
Get-ChildItem public/images/editorial/*.webp | Select-Object Name,Length
~~~

Expected: four WebP files are created. Dimensions must remain 1672×941 for Hero/About and 1448×1086 for Guide/Brand Story; every file must be smaller than its PNG source.

### Task 4: Replace hand-drawn payment SVGs with tested brand assets

**Files:**
- Modify: package.json
- Modify: package-lock.json
- Create: src/components/payment/PaymentIcons.test.tsx
- Modify: src/components/payment/PaymentIcons.tsx

- [ ] **Step 1: Write the failing payment-card test**

Create src/components/payment/PaymentIcons.test.tsx:

~~~tsx
import { render, screen } from "@testing-library/react";
import PaymentIcons from "./PaymentIcons";

const methods = [
  ["visa", "Visa"],
  ["mastercard", "Mastercard"],
  ["amex", "American Express"],
  ["paypal", "PayPal"],
  ["applepay", "Apple Pay"],
  ["googlepay", "Google Pay"],
  ["discover", "Discover"],
] as const;

test("renders each accepted payment method in a uniform accessible card", () => {
  render(<PaymentIcons />);
  expect(screen.getByRole("list", { name: "Accepted payment methods" })).toBeInTheDocument();

  for (const [id, label] of methods) {
    const card = screen.getByTestId("payment-" + id);
    expect(card).toHaveAttribute("aria-label", label);
    expect(card).toHaveClass("payment-icon-card");
  }
});
~~~

- [ ] **Step 2: Verify RED**

Run: npm test -- src/components/payment/PaymentIcons.test.tsx

Expected: FAIL because the SVG implementation contains no payment-card test IDs.

- [ ] **Step 3: Install maintained brand icons**

Run:

~~~powershell
npm install react-icons@5.7.0
~~~

- [ ] **Step 4: Replace PaymentIcons.tsx**

~~~tsx
import type { IconType } from "react-icons";
import {
  FaApplePay, FaCcAmex, FaCcDiscover, FaCcMastercard, FaCcPaypal, FaCcVisa, FaGooglePay,
} from "react-icons/fa6";

const paymentMethods: Array<{ label: string; id: string; icon: IconType }> = [
  { id: "visa", label: "Visa", icon: FaCcVisa },
  { id: "mastercard", label: "Mastercard", icon: FaCcMastercard },
  { id: "amex", label: "American Express", icon: FaCcAmex },
  { id: "paypal", label: "PayPal", icon: FaCcPaypal },
  { id: "applepay", label: "Apple Pay", icon: FaApplePay },
  { id: "googlepay", label: "Google Pay", icon: FaGooglePay },
  { id: "discover", label: "Discover", icon: FaCcDiscover },
];

export default function PaymentIcons() {
  return (
    <div className="flex flex-wrap items-center gap-2" role="list" aria-label="Accepted payment methods">
      {paymentMethods.map(({ icon: Icon, id, label }) => (
        <span
          key={id}
          role="listitem"
          aria-label={label}
          data-testid={"payment-" + id}
          className="payment-icon-card inline-flex h-8 w-12 items-center justify-center rounded-md border border-[#E5E0D8] bg-white px-1.5 text-[#1A3C34] shadow-[0_1px_2px_rgba(15,31,28,0.08)]"
        >
          <Icon aria-hidden="true" size={22} />
        </span>
      ))}
    </div>
  );
}
~~~

- [ ] **Step 5: Verify GREEN**

Run:

~~~powershell
npm test -- src/components/payment/PaymentIcons.test.tsx
npm run lint
~~~

Expected: both commands exit 0.

### Task 5: Integrate images into the two page surfaces

**Files:**
- Modify: src/app/page.tsx
- Modify: src/app/about/page.tsx
- Modify: src/app/globals.css

- [ ] **Step 1: Add EditorialImage imports**

Add this import to both page modules:

~~~tsx
import EditorialImage from "@/components/ui/EditorialImage";
~~~

- [ ] **Step 2: Replace the gradient-only Hero decoration**

Replace the Hero’s current decorative absolute block in src/app/page.tsx with:

~~~tsx
<div className="absolute inset-0" aria-hidden="true">
  <EditorialImage
    src="/images/editorial/hero-airport-departure.webp"
    alt=""
    preload
    sizes="100vw"
    className="hero-editorial-image object-cover"
  />
  <div className="hero-editorial-overlay absolute inset-0" />
</div>
~~~

Leave the existing relative z-10 Hero content, headings, links, and deal card unchanged.

- [ ] **Step 3: Replace the two homepage editorial img tags**

Use these elements in their existing relative 4:3 containers:

~~~tsx
<EditorialImage
  src="/images/editorial/packing-guide-flat-lay.webp"
  alt="A neat travel packing flat lay with organized essentials"
  sizes="(max-width: 767px) 100vw, 50vw"
/>
~~~

~~~tsx
<EditorialImage
  src="/images/editorial/brand-story-departure.webp"
  alt="Travelers leaving a hotel for an evening journey"
  sizes="(max-width: 767px) 100vw, 50vw"
/>
~~~

- [ ] **Step 4: Replace the About-page banner img tag**

Use this in the existing relative 16:9 container:

~~~tsx
<EditorialImage
  src="/images/editorial/about-station-morning.webp"
  alt="A traveler starting a morning rail journey through the mountains"
  sizes="(max-width: 767px) 100vw, 1280px"
/>
~~~

- [ ] **Step 5: Add responsive Hero crop and contrast CSS**

Append immediately after .hero-gradient in src/app/globals.css:

~~~css
.hero-editorial-image { object-position: 58% center; }
.hero-editorial-overlay {
  background: linear-gradient(180deg, rgba(15,31,28,0.56) 0%, rgba(15,31,28,0.66) 48%, rgba(15,31,28,0.78) 100%);
}
@media (max-width: 767px) {
  .hero-editorial-image { object-position: 68% center; }
  .hero-editorial-overlay {
    background: linear-gradient(180deg, rgba(15,31,28,0.64) 0%, rgba(15,31,28,0.72) 50%, rgba(15,31,28,0.84) 100%);
  }
}
~~~

- [ ] **Step 6: Verify integration**

Run:

~~~powershell
npm test
npm run lint
npx next build
~~~

Expected: all tests pass, lint exits 0, and the Next.js 16 production build exits 0.

### Task 6: Visual QA and safe commit handling

**Files:**
- Create: design-qa.md

- [ ] **Step 1: Inspect desktop and mobile**

Run npm run dev -- --port 3000. At 1440px and 390px widths, inspect /, /about, and /checkout.

Expected: Hero copy remains readable; crops are intact; payment cards appear evenly on light checkout and dark Footer surfaces; no horizontal overflow occurs.

- [ ] **Step 2: Record the verified result**

Create design-qa.md:

~~~md
# Design QA

- Reference Hero: public/images/editorial/hero-airport-departure.webp
- Desktop viewport: 1440 × 900
- Mobile viewport: 390 × 844
- [x] Hero composition, crop, and contrast are correct.
- [x] Homepage editorial images use their intended 4:3 slots.
- [x] About banner uses its intended 16:9 slot.
- [x] Payment cards are legible on light and dark backgrounds.
- [x] No horizontal overflow occurs at 390px width.
- [x] Primary links and checkout controls remain usable.

final result: passed
~~~

- [ ] **Step 3: Handle commits safely**

This repository currently has no initial commit and all existing project files are untracked. Do not stage a broad initial commit. Ask the user for a baseline-commit decision before committing any subset of this work.
