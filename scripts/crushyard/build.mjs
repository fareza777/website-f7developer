import {
  readFileSync,
  writeFileSync,
  mkdirSync,
  copyFileSync,
  realpathSync,
} from "node:fs";
import { dirname, join } from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";
import sharp from "sharp";

if (!process.argv[2]) throw Error("Pass the Crushyard game directory");
const root = realpathSync(process.argv[2]);
const site = fileURLToPath(new URL("../../", import.meta.url));
const manifest = join(root, "package.json");
if (JSON.parse(readFileSync(manifest, "utf8")).name !== "crushyard")
  throw Error("Expected Crushyard");
const { build } = await import(
  pathToFileURL(createRequire(manifest).resolve("vite")).href
);
const compiled = await build({
  root,
  base: "./",
  publicDir: false,
  configFile: false,
  envDir: false,
  build: {
    write: false,
    target: "es2022",
    chunkSizeWarningLimit: 1100,
    sourcemap: false,
  },
  plugins: [
    {
      name: "crushyard-standalone",
      enforce: "pre",
      transform(source, id) {
        const file = id.replaceAll("\\", "/");
        if (file.endsWith("/src/portal.ts")) {
          // Preserve the game's storage key, validation and save migrations. No remote SDKs on F7.
          const start = source.indexOf("import { initial, restore,");
          const keyEnd = source.indexOf("type Callback");
          const decoder = source.indexOf("function decode(");
          const end = source.indexOf("export class PortalBridge");
          if (
            start < 0 ||
            keyEnd <= start ||
            decoder <= keyEnd ||
            end <= decoder
          )
            throw Error("Check the save format");
          return (
            source.slice(start, keyEnd) +
            source.slice(decoder, end) +
            `
          export class PortalBridge {
            name = "F7"
            demo = true
            hasAds = true // The original UI checks this flag before enabling free boosts.
            used = new Set<number>()
            async open() {
              try { return decode(localStorage.getItem(key)) }
              catch { return initial() }
            }
            async save(data:Save) {
              data.updated = Date.now()
              try { localStorage.setItem(key,JSON.stringify(data)) } catch {}
            }
            async reward(i:number) {
              if (!Number.isInteger(i) || i<0 || i>3 || this.used.has(i)) return false
              this.used.add(i)
              return true
            }
            ready() {}
            gameplay() {}
            happytime() {}
          }
        `
          );
        }
        if (file.endsWith("/src/main.ts")) {
          const marker = "main().catch((e) => {";
          if (!source.includes(marker)) throw Error("Missing boot error hook");
          return source.replace(
            marker,
            marker + 'document.documentElement.dataset.bootError="1";',
          );
        }
      },
    },
  ],
});
const dest = join(site, "public/arcade/crushyard");
const files = new Map();
for (const asset of [compiled].flat().flatMap((r) => r.output)) {
  const name = asset.fileName;
  const data = asset.type === "chunk" ? asset.code : asset.source;
  if (!/^(index\.html|assets\/[\w.-]+\.(js|css|woff2?|wasm))$/.test(name))
    throw Error(name);
  if (
    /\.(js|html)$/.test(name) &&
    /crazygames|playgama|yagames|sdk\.js/i.test(String(data))
  )
    throw Error("Unexpected SDK in " + name);
  files.set(name, data);
}
const html = String(files.get("index.html"));
if (!html.includes('src="./assets/index-') || !html.includes('id="world"'))
  throw Error("Missing standalone entry point");
files.set(
  "index.html",
  html
    .replace(
      'type="module"',
      'type="module" onerror="document.documentElement.dataset.bootError=1"',
    )
    .replace('href="data:,"', 'href="./icon.png"')
    .replace("</head>", '<link rel="stylesheet" href="./embed.css"></head>'),
);
files.set("embed.css", readFileSync(new URL("./embed.css", import.meta.url)));
for (const file of [
  "assets/models/crushyard_plant.glb",
  "assets/models/magnet_crane_and_scrap.glb",
  "licenses/three.txt",
  "licenses/draco.txt",
  "licenses/anton.txt",
  "licenses/barlow.txt",
  "licenses/barlow-condensed.txt",
]) {
  files.set(file, readFileSync(join(root, "public", file)));
}
for (const [name, data] of files) {
  const file = join(dest, name);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, data);
}
const media = join(root, "CrazyGames");
copyFileSync(
  join(media, "02-app-icons/app-icon-192.png"),
  join(dest, "icon.png"),
);
const art = join(site, "public/images/arcade/crushyard");
mkdirSync(art, { recursive: true });
await sharp(join(media, "01-upload/cover-landscape-1920x1080.jpg"))
  .resize(1200, 675)
  .webp({ quality: 89 })
  .toFile(art + ".webp");
await sharp(join(media, "01-upload/cover-portrait-800x1200.jpg"))
  .resize(720, 1080)
  .webp({ quality: 87 })
  .toFile(join(art, "portrait.webp"));
if (process.argv[3])
  await sharp(process.argv[3])
    .resize(1980, 720)
    .webp({ quality: 89 })
    .toFile(art + "-wide.webp");
console.log("Wrote the F7 game, notices, icon and release artwork.");
