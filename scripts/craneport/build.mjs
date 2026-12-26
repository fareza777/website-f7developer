import {
  readFileSync,
  writeFileSync,
  realpathSync,
  mkdirSync,
  copyFileSync,
  readdirSync,
} from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import sharp from "sharp";

if (!process.argv[2]) throw Error("Pass the Craneport project directory");
const root = realpathSync(process.argv[2]);
const site = fileURLToPath(new URL("../../", import.meta.url));
const manifest = join(root, "package.json");
if (JSON.parse(readFileSync(manifest, "utf8")).name !== "craneport-terminal-4")
  throw Error("Wrong project");
const { build } = await import(
  pathToFileURL(createRequire(manifest).resolve("vite")).href
);
const dest = join(site, "public/arcade/craneport");
const local = readFileSync(
  new URL("./local-bridge.txt", import.meta.url),
  "utf8",
);
const compiled = await build({
  root,
  base: "./",
  configFile: false,
  publicDir: false,
  build: { write: false, target: "es2022", chunkSizeWarningLimit: 1500 },
  plugins: [
    {
      name: "craneport-standalone",
      enforce: "pre",
      transform(src, id) {
        const path = id.replaceAll("\\", "/");
        if (path.endsWith("/src/portal.ts")) {
          // Reuse the game's save validation and migration code, omitting all SDK imports.
          const start = src.indexOf("import { fresh,");
          const end = src.indexOf("async function script(");
          if (start < 0 || end <= start) throw Error("Unexpected save module");
          return src.slice(start, end) + local;
        }
        if (path.endsWith("/src/main.ts"))
          return src.replace(
            "console.error(e)",
            "document.documentElement.dataset.bootError='1';console.error(e)",
          );
      },
    },
  ],
});
const files = [compiled].flat().flatMap((x) => x.output);
const data = (f) => (f.type === "chunk" ? f.code : f.source);
const page = String(data(files.find((f) => f.fileName === "index.html")));
if (!page.includes('src="./assets/index-') || !page.includes('id="operate"'))
  throw Error("Missing Craneport entry");
for (const f of files) {
  if (!/^(index\.html|assets\/[\w.-]+\.(css|js|woff2?|wasm))$/.test(f.fileName))
    throw Error(f.fileName);
  if (
    /\.(js|html)$/.test(f.fileName) &&
    /crazygames|playgama|yagames|sdk\.js/i.test(String(data(f)))
  )
    throw Error("Found portal SDK");
}
for (const f of files) {
  const target = join(dest, f.fileName);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(
    target,
    f.fileName === "index.html"
      ? page
          .replace(
            'type="module"',
            'type="module" onerror="document.documentElement.dataset.bootError=1"',
          )
          .replace(
            "</head>",
            '<link rel="stylesheet" href="./embed.css" />\n  </head>',
          )
      : data(f),
  );
}
for (const folder of ["assets/models", "licenses"]) {
  const from = join(root, "public", folder);
  mkdirSync(join(dest, folder), { recursive: true });
  for (const file of readdirSync(from)) {
    if (file === "bridge.txt") continue;
    if (!/\.(txt|glb)$/.test(file)) throw Error(file);
    copyFileSync(join(from, file), join(dest, folder, file));
  }
}
const art = join(site, "public/images/arcade/craneport");
await sharp(
  join(root, "Craneport-Media/01-CrazyGames/Cover-Landscape-1920x1080.jpg"),
)
  .resize(1200, 675)
  .webp({ quality: 89 })
  .toFile(art + ".webp");
await sharp(join(root, "studio/masters/f7-wide.png"))
  .resize(1980, 720)
  .webp({ quality: 89 })
  .toFile(art + "-wide.webp");
