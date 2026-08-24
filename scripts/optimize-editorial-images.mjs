import { fileURLToPath } from "node:url";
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
    sharp(fileURLToPath(new URL(`${name}.png`, editorialDir)))
      .webp({ quality: 82, effort: 6 })
      .toFile(fileURLToPath(new URL(`${name}.webp`, editorialDir)))
  )
);
