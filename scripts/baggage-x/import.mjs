// Import the standalone production build and the two F7 artwork formats.
import {
  copyFileSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  realpathSync,
  writeFileSync,
} from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

if (!process.argv[2]) throw Error("Pass the Baggage X game directory");
const root = realpathSync(process.argv[2]);
const site = fileURLToPath(new URL("../../", import.meta.url));
const dist = join(root, "dist");
const target = join(site, "public/arcade/baggage-x");
const game = JSON.parse(readFileSync(join(root, "package.json"), "utf8"));
if (game.name !== "baggage-x-airport-cargo-hub") throw Error("Wrong game");

const entries = readdirSync(dist, { recursive: true, withFileTypes: true });
const files = entries.filter((item) => !item.isDirectory());
for (const entry of files) {
  if (
    !entry.isFile() ||
    !/\.(?:js|css|html|woff2?|wasm|glb|hdr|svg|webp|txt)$/.test(entry.name)
  )
    throw Error("Unexpected game asset: " + entry.name);
  if (
    /\.(?:js|html)$/.test(entry.name) &&
    /crazygames|playgama/i.test(
      readFileSync(join(entry.parentPath, entry.name), "utf8"),
    )
  )
    throw Error("Use npm run build for a standalone distribution");
}
const page = readFileSync(join(dist, "index.html"), "utf8");
if (!page.includes('src="./assets/index-') || !page.includes("Baggage X"))
  throw Error("Missing Baggage X entry point");
for (const entry of files) {
  const src = join(entry.parentPath, entry.name);
  const dest = join(target, relative(dist, src));
  mkdirSync(dirname(dest), { recursive: true });
  copyFileSync(src, dest);
}
writeFileSync(
  join(target, "index.html"),
  page.replace(
    'type="module"',
    'type="module" onerror="document.documentElement.dataset.bootError=1"',
  ),
);
// Same Three.js decoder as Solar Raft.
copyFileSync(
  join(site, "public/arcade/solar-raft/licenses/Draco-Apache-2.0.txt"),
  join(target, "Draco-Apache-2.0.txt"),
);
const art = join(site, "public/images/arcade/baggage-x");
await sharp(join(root, "CrazyGames-Store/01-Upload/Cover-Landscape.jpg"))
  .resize(1200, 675)
  .webp({ quality: 89 })
  .toFile(art + ".webp");
await sharp(join(root, "qa/store/f7-banner.png"))
  .resize(1980, 720)
  .webp({ quality: 89 })
  .toFile(art + "-wide.webp");
