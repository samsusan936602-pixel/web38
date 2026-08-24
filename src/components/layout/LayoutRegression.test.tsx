import { readFileSync } from "node:fs";
import path from "node:path";
import { act, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import CookieBanner from "./CookieBanner";

const globalsPath = path.resolve(process.cwd(), "src/app/globals.css");

describe("layout regressions", () => {
  beforeEach(() => {
    localStorage.clear();
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  test("does not reset the margin and padding used by Tailwind utilities", () => {
    const styles = readFileSync(globalsPath, "utf8");

    expect(styles).not.toMatch(/\*\s*\{[\s\S]*?margin:\s*0;[\s\S]*?padding:\s*0;/);
  });

  test("renders cookie consent as an inset card instead of an edge-to-edge strip", () => {
    render(<CookieBanner />);

    act(() => {
      vi.advanceTimersByTime(1500);
    });

    const banner = screen.getByRole("region", { name: "Cookie consent" });
    expect(banner).toHaveClass("bottom-4", "left-4", "right-4", "rounded-2xl");
  });
});
