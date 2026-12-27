import { mkdirSync, readFileSync, realpathSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import sharp from "sharp";

if (!process.argv[2]) throw Error("Pass the ColdChain game directory");
const root = realpathSync(process.argv[2]);
const site = fileURLToPath(new URL("../../", import.meta.url));
const manifest = join(root, "package.json");
if (
  JSON.parse(readFileSync(manifest, "utf8")).name !==
  "coldchain-arctic-logistics-depot"
)
  throw Error("Expected the ColdChain project");

const { build } = await import(
  pathToFileURL(createRequire(manifest).resolve("vite")).href
);
const result = await build({
  root,
  base: "./",
  configFile: join(root, "vite.config.ts"),
  publicDir: false,
  envDir: false,
  build: { write: false, modulePreload: false, sourcemap: false },
  plugins: [
    {
      name: "coldchain-f7",
      enforce: "pre",
      transform(code, id) {
        const path = id.replaceAll("\\", "/");
        if (path.endsWith("/src/platform/hosts.ts")) {
          // Keep the original bridge and save schema, but omit all third-party loaders.
          return 'export function targetFor() { return "web-f7" } export async function connect() { return null }';
        }
        if (path.endsWith("/src/app.ts")) {
          const blur = "window.addEventListener('blur',interrupt)";
          if (!code.includes(blur)) throw Error("Check the focus handler");
          // F7 briefly focuses its fullscreen button. Release pedals immediately,
          // then pause only if focus stays outside the frame. Hidden tabs still
          // pause and save synchronously through the game's visibility handler.
          return code.replace(
            blur,
            `let blurTimer = 0
             window.addEventListener('blur', () => {
               if (self === top) return interrupt()
               input.reset()
               clearTimeout(blurTimer)
               blurTimer = window.setTimeout(() => {
                 if (!document.hasFocus()) interrupt()
               }, 300)
             })
             window.addEventListener('focus', () => clearTimeout(blurTimer))`,
          );
        }
        if (path.endsWith("/src/main.ts")) {
          const marker = "startApp().catch(error=>{";
          if (!code.includes(marker)) throw Error("Check the boot error hook");
          return code.replace(
            marker,
            marker + 'document.documentElement.dataset.bootError = "1";',
          );
        }
      },
    },
  ],
});

const files = new Map();
for (const item of [result].flat().flatMap((entry) => entry.output)) {
  const file = item.fileName;
  if (!/^(index\.html|assets\/[\w.-]+\.(css|js|woff2?|wasm))$/.test(file))
    throw Error("Unexpected build output " + file);
  const data = item.type === "chunk" ? item.code : item.source;
  if (
    /\.(js|html)$/.test(file) &&
    /crazygames|playgama|yagames|sdk\.js/i.test(String(data))
  )
    throw Error("Unexpected portal reference in " + file);
  files.set(file, data);
}
const html = String(files.get("index.html"));
if (!html.includes('src="./assets/index-') || !html.includes('id="world"'))
  throw Error("The ColdChain entry must use relative paths");
files.set(
  "index.html",
  html
    .replace(
      'type="module"',
      'type="module" onerror="document.documentElement.dataset.bootError=1"',
    )
    .replace(
      "</head>",
      '  <script>if(self!==top)document.documentElement.classList.add("f7-frame")</script>\n    <link rel="stylesheet" href="./embed.css">\n  </head>',
    ),
);
files.set("embed.css", readFileSync(new URL("./embed.css", import.meta.url)));
for (const file of [
  "NOTICE.txt",
  "ice.svg",
  "assets/models/coldchain_depot.glb",
  "assets/models/electric_forklift.glb",
  "assets/models/cargo_pallets_and_reefers.glb",
]) {
  files.set(file, readFileSync(join(root, "public", file)));
}

const art = join(root, "docs", "media");
const cover = await sharp(join(art, "coldchain-cover.jpg"))
  .resize(1200, 675)
  .webp({ quality: 89 })
  .toBuffer();
const wide = await sharp(join(art, "coldchain-wide.png"))
  .resize(1980, 720)
  .webp({ quality: 89 })
  .toBuffer();

const dest = join(site, "public/arcade/coldchain");
for (const [file, data] of files) {
  const target = join(dest, file);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, data);
}
const images = join(site, "public/images/arcade");
writeFileSync(join(images, "coldchain.webp"), cover);
writeFileSync(join(images, "coldchain-wide.webp"), wide);
console.log("Wrote %d ColdChain game files and two covers.", files.size);
