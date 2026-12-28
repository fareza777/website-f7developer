import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

if (!process.argv[2]) throw new Error("Pass the Mawtide game checkout.");
const site = fileURLToPath(new URL("../../", import.meta.url));
const release = resolve(process.argv[2], "release");
const web = join(release, "Web");
const images = join(site, "public/images/arcade");
const version = readFileSync(join(release, "version.txt"), "utf8").trim();
const html = readFileSync(join(web, "index.html"), "utf8");
const entry = '<script src="game.js"></script>';
if (
  !html.includes(entry) ||
  /mawtide-platform|<script[^>]+src=["'](?:https?:)?\/\//i.test(html)
) {
  throw new Error("Expected the independent web build without a portal SDK.");
}

const files = new Map();
files.set(
  "index.html",
  html
    .replace("</head>", '<link rel="stylesheet" href="embed.css">\n</head>')
    .replace(
      entry,
      '<script src="game.js" onerror="document.documentElement.dataset.bootError=1"></script>',
    ),
);
files.set("embed.css", readFileSync(new URL("./embed.css", import.meta.url)));
// The F7 fullscreen control briefly takes focus from the iframe. Give the
// player time to return focus. Input reset and visibilitychange stay immediate.
// Match just the pause handler and fail on an unreviewed bundle change.
const game = readFileSync(join(web, "game.js"), "utf8");
const pauseOnBlur =
  'window.addEventListener("blur",()=>{this.input.active&&this.pause()})';
if (game.split(pauseOnBlur).length !== 2) {
  throw new Error("Review the Mawtide pause handler before updating F7.");
}
files.set(
  "game.js",
  game.replace(
    pauseOnBlur,
    'window.addEventListener("blur",()=>{if(this.input.active)setTimeout(()=>{if(this.input.active&&!document.hasFocus())this.pause()},250)})',
  ),
);
for (const file of ["game.css", "assets/licenses.txt"]) {
  files.set(file, readFileSync(join(web, file)));
}
for (const item of readdirSync(join(web, "assets"), { withFileTypes: true })) {
  if (
    item.isFile() &&
    /^[\w.-]+\.(?:webp|png|svg|woff2|mp3)$/.test(item.name)
  ) {
    const file = "assets/" + item.name;
    files.set(file, readFileSync(join(web, file)));
  }
}

const press = join(release, "Press");
const cover = await sharp(
  join(press, "Covers", "Mawtide-Landscape-1920x1080.jpg"),
)
  .resize(1200, 675)
  .webp({ quality: 89 })
  .toBuffer();
// Keep the fry and the shrimp together in the shallow spotlight frame.
const wide = await sharp(
  join(press, "Clean", "Mawtide-Evolution-1920x1080.jpg"),
)
  .extract({ left: 0, top: 298, width: 1920, height: 698 })
  .resize(1980, 720)
  .webp({ quality: 89 })
  .toBuffer();

const dest = join(site, "public/arcade/mawtide");
mkdirSync(join(dest, "assets"), { recursive: true });
for (const [file, data] of files) writeFileSync(join(dest, file), data);
writeFileSync(join(images, "mawtide.webp"), cover);
writeFileSync(join(images, "mawtide-wide.webp"), wide);
console.log("Mawtide %s: %d web files and two covers.", version, files.size);
