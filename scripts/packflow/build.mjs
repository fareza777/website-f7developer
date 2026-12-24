import {
  copyFileSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  realpathSync,
  writeFileSync,
} from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, relative } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import sharp from "sharp";

if (!process.argv[2]) throw Error("Pass the PackFlow game directory");
const root = realpathSync(process.argv[2]);
const site = fileURLToPath(new URL("../../", import.meta.url));
const manifest = join(root, "package.json");
if (
  JSON.parse(readFileSync(manifest, "utf8")).name !==
  "packflow-express-warehouse"
)
  throw Error("Wrong game");
const { build } = await import(
  pathToFileURL(createRequire(manifest).resolve("vite")).href
);
const dist = join(root, "checks", "f7-build");
const target = join(site, "public/arcade/packflow");
const bridge = readFileSync(
  new URL("./local-bridge.txt", import.meta.url),
  "utf8",
);
const portal = join(root, "src", "portal.ts").replaceAll("\\", "/");
await build({
  root,
  base: "./",
  configFile: false,
  build: { outDir: dist, chunkSizeWarningLimit: 1500 },
  plugins: [
    {
      name: "packflow-f7",
      enforce: "pre",
      transform(source, id) {
        const path = id.replaceAll("\\", "/");
        if (path === portal) return bridge;
        if (path.endsWith("/src/controls.ts")) {
          // The parent's fullscreen button takes focus briefly. Still stop any held keys.
          return source.replace(
            "addEventListener('blur', pause)",
            `addEventListener('blur', () => {
        reset()
        setTimeout(() => { if (!document.hasFocus()) pause() }, 300)
     })`,
          );
        }
        if (path.endsWith("/src/main.ts"))
          return source.replace(
            "console.error(e)",
            "document.documentElement.dataset.bootError='1'; console.error(e)",
          );
      },
    },
  ],
});
const files = readdirSync(dist, {
  recursive: true,
  withFileTypes: true,
}).filter((f) => !f.isDirectory());
for (const entry of files) {
  if (
    !entry.isFile() ||
    !/\.(?:html|css|js|woff2?|wasm|glb|mp3|svg|webp|png|txt|json)$/.test(
      entry.name,
    )
  )
    throw Error("Unexpected asset " + entry.name);
  if (
    /\.(?:html|js)$/.test(entry.name) &&
    /crazygames|playgama|YaGames/.test(
      readFileSync(join(entry.parentPath, entry.name), "utf8"),
    )
  )
    throw Error("Portal SDK found in standalone build");
}
const page = readFileSync(join(dist, "index.html"), "utf8");
if (!page.includes('src="./assets/index-') || !page.includes("PackFlow"))
  throw Error("Missing PackFlow entry point");
for (const entry of files) {
  if (entry.name === "triangles.json") continue;
  const src = join(entry.parentPath, entry.name);
  const dest = join(target, relative(dist, src));
  mkdirSync(dirname(dest), { recursive: true });
  copyFileSync(src, dest);
}
writeFileSync(
  join(target, "index.html"),
  page
    .replace(
      'type="module"',
      'type="module" onerror="document.documentElement.dataset.bootError=1"',
    )
    .replace(
      "</head>",
      '<link rel="stylesheet" href="./embed.css" />\n  </head>',
    ),
);
copyFileSync(
  join(site, "public/arcade/solar-raft/licenses/Draco-Apache-2.0.txt"),
  join(target, "Draco-Apache-2.0.txt"),
);
const dest = join(site, "public/images/arcade/packflow");
await sharp(join(root, "Store/Covers/PackFlow-1920x1080.jpg"))
  .resize(1200, 675)
  .webp({ quality: 89 })
  .toFile(dest + ".webp");
await sharp(join(root, "Store/F7/packflow-banner.png"))
  .resize(1980, 720)
  .webp({ quality: 89 })
  .toFile(dest + "-wide.webp");
