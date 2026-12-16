// Build the website edition in isolation. Leave the original offline ZIP and source alone.
import {
  cpSync,
  mkdirSync,
  readFileSync,
  realpathSync,
  writeFileSync,
} from "node:fs";
import { createRequire } from "node:module";
import { join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import sharp from "sharp";

if (!process.argv[2]) throw new Error("Pass the Stormbound Rescue checkout");
const root = realpathSync(process.argv[2]);
const fromGame = createRequire(join(root, "package.json"));
if (fromGame("./package.json").name !== "stormbound-rescue")
  throw new Error("Wrong source");
const { build, normalizePath } = await import(
  pathToFileURL(fromGame.resolve("vite"))
);
const here = fileURLToPath(new URL(".", import.meta.url));
const site = resolve(here, "../..");
const work = join(site, "artifacts/storm-source");
const outDir = join(site, "public/arcade/stormbound-rescue");
const art = join(site, "public/images/arcade/stormbound-rescue");
const read = (file) => readFileSync(file, "utf8").replaceAll("\r\n", "\n");
mkdirSync(work, { recursive: true });
cpSync(join(root, "src"), join(work, "src"), { recursive: true });
cpSync(join(root, "index.html"), join(work, "index.html"));
function edit(file, changes) {
  const path = join(work, file);
  let source = read(path);
  for (const [match, replacement] of changes) {
    const next = source.replace(match, () => replacement);
    if (next === source)
      throw new Error("Check the source revision in " + file + " at " + match);
    source = next;
  }
  writeFileSync(path, source);
}

// Supply the existing F7 cover and hero slots using the studio's own artwork.
await sharp(join(root, "CrazyGames/Covers/landscape-1920x1080.jpg"))
  .resize(864, 486)
  .webp({ quality: 89 })
  .toFile(art + ".webp");
await sharp(join(root, "artwork/land.png"))
  .resize(1980, 720)
  .webp({ quality: 86 })
  .toFile(art + "-wide.webp");

// Vite emits separate, content-hashed files. Only the selected texture tier is fetched.
const maps = ["sky", "spray", "foam", "metal"];
const textures = join(work, "src/textures");
for (const key of maps) {
  const input = sharp(join(textures, key + ".jpg"));
  const sky = key === "sky";
  await input
    .clone()
    .resize(sky ? 2046 : 1024)
    .webp({ quality: 85 })
    .toFile(join(textures, key + ".webp"));
  await input
    .clone()
    .resize(sky ? 1440 : 768)
    .webp({ quality: 80 })
    .toFile(join(textures, key + "-small.webp"));
}
edit("src/render/world.ts", [
  ...maps.map((key, i) => [
    "import " +
      ["sky", "spray", "foam", "steel"][i] +
      "Url from '../textures/" +
      key +
      ".jpg'",
    "import " +
      key +
      "Full from '../textures/" +
      key +
      ".webp'\nimport " +
      key +
      "Small from '../textures/" +
      key +
      "-small.webp'",
  ]),
  [
    "function loadMaps()",
    "function loadMaps(small: boolean, progress: () => void)",
  ],
  [
    "[skyUrl, sprayUrl, foamUrl, steelUrl].map((url) => loader.loadAsync(url))",
    "(small ? [skySmall,spraySmall,foamSmall,metalSmall] : [skyFull,sprayFull,foamFull,metalFull]).map(async url => {const texture = await loader.loadAsync(url); progress(); return texture})",
  ],
  ["map.anisotropy = 4", "map.anisotropy = small ? 2 : 4"],
]);
edit("index.html", [
  [
    '<link rel="stylesheet" href="/src/helm.css">',
    '<link rel="stylesheet" href="/src/helm.css">\n  <link rel="stylesheet" href="/embed.css">',
  ],
  [
    "function failed(){",
    "function failed(){ document.documentElement.setAttribute('data-boot-error','')",
  ],
  [
    "meter.setAttribute('aria-valuenow'",
    "meter.style.setProperty('--p', String(percent / 100))\n        meter.setAttribute('aria-valuenow'",
  ],
]);
cpSync(join(here, "embed.css"), join(work, "embed.css"));
edit("src/main.ts", [
  ["loadingProgress(88)", "loadingProgress(12)"],
  [
    "function error(e: unknown) {",
    "function error(e: unknown) {\n  document.documentElement.setAttribute('data-boot-error', '')",
  ],
  [
    "const world = worldUniforms(await loadMaps())",
    `const limited = compact && (navigator.hardwareConcurrency <= 4 || ((navigator as Navigator & {deviceMemory?:number}).deviceMemory ?? 8) <= 4)
  let loaded = 0
  const world = worldUniforms(await loadMaps(compact || !!software, () => loadingProgress(20 + 15 * ++loaded)))`,
  ],
  [
    "let pixels = software ? 430000 : compact ? 1050000 : 2100000",
    `const ceiling = software ? 430000 : limited ? 720000 : compact ? 1120000 : integrated ? 1850000 : 2400000
  let pixels = software ? 430000 : limited ? 540000 : compact ? 840000 : integrated ? 1440000 : 2100000`,
  ],
  [
    "[pixels, 680000, 2650000]",
    "[pixels, compact ? 460000 : 680000, compact ? 1350000 : 2650000]",
  ],
  [
    "profile.quality === 2\n        ? 2",
    "profile.quality === 2 && !compact && !software\n        ? 2",
  ],
  [
    "software ? 260000 : 480000",
    "software ? 260000 : compact ? 340000 : 480000",
  ],
  [
    "Math.min(compact ? 1310000 : 2400000, pixels * 1.1)",
    "Math.min(ceiling, pixels * 1.1)",
  ],
  ["if (seconds > 3)", "if (seconds > (frames < 32 ? 1.1 : 3))"],
  [
    "window.addEventListener('resize', resize)",
    `let pendingResize = false
  window.addEventListener('resize', () => { pendingResize = true })`,
  ],
  [
    "if (menu && !draw) {",
    "if (pendingResize) { pendingResize = false; resize() }\n    if (menu && !draw) {",
  ],
  [
    "started = camera.startedRun = true",
    "started = camera.startedRun = true\n      document.getElementById('helm')!.classList.add('sailing')",
  ],
  [
    "started = false\n    spray",
    "started = false\n    document.getElementById('helm')!.classList.remove('sailing')\n    spray",
  ],
  [
    "setTimeout(() => (loading.hidden = true), 350)",
    "setTimeout(() => { loading.hidden = true; document.body.classList.add('at-helm') }, window === window.top ? 350 : 0)",
  ],
]);
// Release held input immediately, but keep a fullscreen focus transfer from opening Pause.
edit("src/simulation/controls.ts", [
  [
    "this.clear()\n      command('hide')",
    `this.clear()
      window.setTimeout(() => { if (!document.hasFocus() && !document.hidden) command('hide') }, 200)`,
  ],
  ["private boosting = false", "private boostId = -1"],
  [
    "gas.onpointerdown = (e) => {",
    "gas.onpointerdown = (e) => {\n      if (this.boostId !== -1) return",
  ],
  ["this.boosting = true", "this.boostId = e.pointerId"],
  [
    "() => {\n          this.boosting = false",
    "(e) => {\n          if (this.boostId === e.pointerId) this.boostId = -1",
  ],
  ["this.boosting = false", "this.boostId = -1"],
  ["this.boosting ||", "this.boostId !== -1 ||"],
]);
edit("src/game/hud.ts", [
  [
    "compass(this.compass, m, v)",
    "if (innerWidth > 640) compass(this.compass, m, v)",
  ],
]);
await build({
  root: work,
  configFile: false,
  envFile: false,
  base: "./",
  publicDir: false,
  resolve: {
    alias: {
      "three/addons": normalizePath(
        join(root, "node_modules/three/examples/jsm"),
      ),
      three: normalizePath(
        join(root, "node_modules/three/build/three.module.js"),
      ),
    },
  },
  build: {
    outDir,
    emptyOutDir: false,
    assetsInlineLimit: 0,
    chunkSizeWarningLimit: 1024,
    modulePreload: false,
  },
});
const credits = [
  "LICENSE",
  "node_modules/three/LICENSE",
  ...["barlow", "barlow-condensed", "ibm-plex-mono"].map(
    (name) => "src/fonts/" + name + ".LICENSE.txt",
  ),
];
writeFileSync(
  join(outDir, "LICENSES.txt"),
  credits.map((file) => read(join(root, file))).join("\n\n"),
);
