// Rebuild manually with the game's dependencies and Dreadbell media kit installed.
// Only the static output is needed for a production build of the F7 site.
import { cpSync, readFileSync, writeFileSync, realpathSync } from "node:fs";
import { createRequire } from "node:module";
import { join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import sharp from "sharp";

if (!process.argv[2]) throw Error("Pass the game checkout directory");
const root = realpathSync(process.argv[2]);
const fromGame = createRequire(join(root, "package.json"));
if (fromGame("./package.json").name !== "vesperfall")
  throw Error("Wrong checkout");
const { build, normalizePath } = await import(
  pathToFileURL(fromGame.resolve("vite"))
);
const { unzipSync } = fromGame("fflate");
const kit = resolve(
  process.argv[3] || join(root, "release/Dreadbell-CrazyGames"),
);
const art = unzipSync(readFileSync(join(kit, "03-Game/dreadbell.zip")), {
  filter: ({ name }) =>
    [
      "index.html",
      "dreadbell.svg",
      "dreadbell.webp",
      "favicon.png",
      "touch.png",
    ].includes(name),
});
const template = Buffer.from(art["index.html"]).toString("utf8");
if (!template.includes("<title>Dreadbell: Knight Action RPG</title>"))
  throw Error("Wrong kit");
const site = fileURLToPath(new URL("../../", import.meta.url));
const outDir = join(site, "public/arcade/dreadbell");
const source = normalizePath(join(root, "src"));

await build({
  root,
  base: "./",
  configFile: false,
  build: { outDir, copyPublicDir: false, emptyOutDir: false },
  plugins: [
    {
      name: "dreadbell-f7",
      enforce: "pre",
      transform(code, id) {
        if (id === source + "/platform.js") {
          // The portal adapter otherwise loads a third-party SDK in any iframe.
          const save = code.indexOf("export function save(data)");
          if (save < 0) throw Error("Review the game's storage adapter");
          return [
            "const sdk = null, key = 'dreadbell.progress.1'",
            "export async function connect() {}",
            "export function gameEvent() {}",
            code.slice(save),
          ].join("\n");
        }
        if (id === source + "/main.js") {
          return code.replace(
            "function failure(text) {",
            "function failure(text) { document.documentElement.dataset.bootError = 'true';",
          );
        }
      },
      transformIndexHtml(html) {
        // Keep the source markup and the freshly hashed JS/CSS references.
        const logo = template.match(/<h1><img [^>]+><\/h1>/)?.[0];
        const style = template.match(/<style>[\s\S]*?<\/style>/)?.[0];
        if (!logo || !style)
          throw Error("Review the Dreadbell title treatment");
        const branded = html
          .replace(
            /<title>.*?<\/title>/,
            "<title>Dreadbell: Knight Action RPG</title>",
          )
          .replace("Vesperfall game", "Dreadbell game")
          .replace('href="data:,"', 'href="./favicon.png" type="image/png"')
          .replace(
            "</head>",
            '<link rel="apple-touch-icon" href="./touch.png" />\n    ' +
              style +
              "\n  </head>",
          )
          .replace(
            /<h1>Vesperfall<\/h1>\s*<div class="subtitle">Requiem of the Deep<\/div>/,
            logo,
          );
        if (branded.includes("Vesperfall") || !branded.includes(logo))
          throw Error("Review title markup");
        return branded;
      },
    },
  ],
});
const assets = join(root, "public");
cpSync(assets, outDir, {
  recursive: true,
  filter: (file) => file !== join(assets, "vesper.webp"),
});
for (const file of ["dreadbell.svg", "favicon.png", "touch.png"]) {
  writeFileSync(join(outDir, file), art[file]);
}
// Use the new title painting at the URL referenced by the game stylesheet.
writeFileSync(join(outDir, "vesper.webp"), art["dreadbell.webp"]);
const images = join(site, "public/images/arcade");
await sharp(join(kit, "01-Covers/landscape-1920x1080.jpg"))
  .resize(864, 486)
  .webp({ quality: 88 })
  .toFile(join(images, "dreadbell.webp"));
await sharp(join(kit, "06-Masters/menu.png"))
  .resize(1980, 720, { position: "top" })
  .webp({ quality: 87 })
  .toFile(join(images, "dreadbell-wide.webp"));
