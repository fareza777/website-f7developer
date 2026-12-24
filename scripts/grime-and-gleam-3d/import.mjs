// Import the standalone production build and the two F7 artwork formats for Grime & Gleam 3D.
import {
  copyFileSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  realpathSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

if (!process.argv[2]) throw Error("Pass the Grime & Gleam 3D game directory");
const root = realpathSync(process.argv[2]);
const bannerPath = process.argv[3] ? realpathSync(process.argv[3]) : null;
const site = fileURLToPath(new URL("../../", import.meta.url));
const dist = join(root, "dist");
const target = join(site, "public/arcade/grime-and-gleam-3d");
const game = JSON.parse(readFileSync(join(root, "package.json"), "utf8"));
if (game.name !== "grime-and-gleam-3d") throw Error("Wrong game: " + game.name);

rmSync(target, { recursive: true, force: true });
mkdirSync(target, { recursive: true });

const entries = readdirSync(dist, { recursive: true, withFileTypes: true });
const files = entries.filter((item) => !item.isDirectory());
for (const entry of files) {
  if (
    !entry.isFile() ||
    !/\.(?:js|css|html|png|svg|webp|txt)$/.test(entry.name)
  ) {
    throw Error("Unexpected game asset: " + entry.name);
  }
  const src = join(entry.parentPath, entry.name);
  const dest = join(target, relative(dist, src));
  mkdirSync(dirname(dest), { recursive: true });
  copyFileSync(src, dest);
}

// Sanitize index.html for standalone F7 Arcade (zero external SDK script, ad-free copy, boot-error hook)
let page = readFileSync(join(dist, "index.html"), "utf8");
if (!page.includes("GRIME") || !page.includes('src="./assets/index-')) {
  throw Error("Missing Grime & Gleam 3D entry point");
}
page = page
  .replace(
    /\s*<script[^>]*sdk\.crazygames\.com[^>]*><\/script>\s*/gi,
    "\n  ",
  )
  .replace(
    'type="module"',
    'type="module" onerror="document.documentElement.dataset.bootError=1"',
  )
  .replace(/Watch short ad for 45s Super Pressure Surge/g, "Activate Free 45s Super Pressure Surge")
  .replace(/▶ Watch Ad: 2x Payout/g, "✨ Claim Free 2x Artisan Bonus");

writeFileSync(join(target, "index.html"), page);

// Bundled third-party library notice (Three.js MIT)
writeFileSync(
  join(target, "licenses.txt"),
  `Grime & Gleam 3D — Third-Party Software Notices\n\n` +
    `three (https://threejs.org/)\n` +
    `The MIT License\n` +
    `Copyright © 2010-2026 three.js authors\n\n` +
    `Permission is hereby granted, free of charge, to any person obtaining a copy\n` +
    `of this software and associated documentation files (the "Software"), to deal\n` +
    `in the Software without restriction, including without limitation the rights\n` +
    `to use, copy, modify, merge, publish, distribute, sublicense, and/or sell\n` +
    `copies of the Software, and to permit persons to whom the Software is\n` +
    `furnished to do so, subject to the following conditions:\n\n` +
    `The above copyright notice and this permission notice shall be included in\n` +
    `all copies or substantial portions of the Software.\n`,
);

// 1. 16:9 Landscape card artwork (1200x675)
const art = join(site, "public/images/arcade/grime-and-gleam-3d");
await sharp(join(root, "cover_16x9.jpg"))
  .resize(1200, 675, { fit: "cover", position: "center" })
  .webp({ quality: 89 })
  .toFile(art + ".webp");

// 2. ~2.75:1 Text-Free Panorama for Homepage Hero Spotlight (1980x720)
// Keep the full height of the 16:9 text-free workshop banner on the right (1280x720)
// and seamlessly blend a warm dark mahogany gradient across the left 700px so the
// headline on the left sits over crisp dark atmosphere and the entire lantern fits uncropped!
const heroSrc = bannerPath ?? join(root, "cover_16x9.jpg");
const rightPanel = await sharp(heroSrc)
  .resize(1280, 720, { fit: "cover", position: "center" })
  .toBuffer();

// Extract a soft blurred strip from the left edge of the workshop banner to stretch across the left backdrop
const leftBackdrop = await sharp(rightPanel)
  .extract({ left: 0, top: 0, width: 420, height: 720 })
  .resize(900, 720, { fit: "fill" })
  .blur(18)
  .modulate({ brightness: 0.62 })
  .toBuffer();

// Smooth alpha feather mask for rightPanel's left edge so seam is 100% invisible
const fadeSvg = Buffer.from(
  `<svg width="1280" height="720" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="white" stop-opacity="0"/>
        <stop offset="18%" stop-color="white" stop-opacity="1"/>
        <stop offset="100%" stop-color="white" stop-opacity="1"/>
      </linearGradient>
    </defs>
    <rect width="1280" height="720" fill="url(#g)"/>
  </svg>`,
);

const featheredRight = await sharp(rightPanel)
  .ensureAlpha()
  .composite([{ input: fadeSvg, blend: "dest-in" }])
  .png()
  .toBuffer();

await sharp({
  create: {
    width: 1980,
    height: 720,
    channels: 4,
    background: { r: 16, g: 12, b: 10, alpha: 1 },
  },
})
  .composite([
    { input: leftBackdrop, left: 0, top: 0 },
    { input: featheredRight, left: 700, top: 0 },
  ])
  .webp({ quality: 90 })
  .toFile(art + "-wide.webp");

console.log("Imported Grime & Gleam 3D standalone build and artwork into F7 Arcade!");
