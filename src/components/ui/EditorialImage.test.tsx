import type { ComponentProps } from "react";
import { render, screen } from "@testing-library/react";
import { expect, test, vi } from "vitest";

vi.mock("next/image", () => ({
  default: ({
    fill: _fill,
    preload: _preload,
    ...props
  }: ComponentProps<"img"> & { fill?: boolean; preload?: boolean }) => (
    <img {...props} />
  ),
}));

import EditorialImage from "./EditorialImage";

test("renders a responsive local editorial image", () => {
  render(
    <div className="relative h-60">
      <EditorialImage
        src="/images/editorial/hero-airport-departure.webp"
        alt=""
        preload
        sizes="100vw"
      />
    </div>
  );

  const image = screen.getByRole("presentation");
  expect(image).toHaveAttribute(
    "src",
    "/images/editorial/hero-airport-departure.webp"
  );
  expect(image).toHaveAttribute("sizes", "100vw");
  expect(image).toHaveClass("object-cover");
});
