// Build the F7 distribution from an installed Abyssal Reel checkout.
import { createRequire } from "node:module";
import { existsSync, readFileSync, realpathSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import sharp from "sharp";

if (!process.argv[2]) throw Error("Pass the Abyssal Reel game directory");
const root = realpathSync(process.argv[2]);
const game = createRequire(join(root, "package.json"));
if (game("./package.json").name !== "abyssal-reel") throw Error("Wrong game");
const site = resolve(fileURLToPath(new URL(".", import.meta.url)), "../..");
const outDir = join(site, "public/arcade/abyssal-reel");
if (existsSync(outDir) && realpathSync(outDir) !== outDir)
  throw Error("Unexpected distribution path");
const { build, normalizePath } = await import(
  pathToFileURL(game.resolve("vite"))
);
const adapter = normalizePath(join(root, "src/platform.js"));
let replaced = false;
await build({
  root,
  base: "./",
  mode: "production",
  build: { outDir, emptyOutDir: true, sourcemap: false },
  plugins: [
    {
      name: "abyssal-reel-f7",
      enforce: "pre",
      transform(code, id) {
        if (normalizePath(id) === normalizePath(join(root, "src/port.css"))) {
          return (
            code +
            "\n" +
            readFileSync(new URL("./embed.css", import.meta.url), "utf8")
          );
        }
        if (normalizePath(id) !== adapter) return;
        replaced = true;
        // The game hides optional rewards when the host has no ad provider.
        return `export class Platform {
        busy=false
        muted=false
        sync(){}
        happy(){}
        ad(){}
      }`;
      },
      generateBundle(_, bundle) {
        if (!replaced) throw Error("Missing game adapter");
        for (const file of Object.values(bundle)) {
          if (
            file.type === "chunk" &&
            /crazygames|window\.film/i.test(file.code)
          )
            throw Error("Unexpected portal or capture code");
        }
      },
      transformIndexHtml(html) {
        return html.replace(
          'type="module"',
          'type="module" onerror="document.documentElement.dataset.bootError=1"',
        );
      },
    },
  ],
});

for (const filename of ["index.html", "licenses.txt"]) {
  const file = join(outDir, filename);
  writeFileSync(
    file,
    readFileSync(file, "utf8").replace(/\r\n/g, "\n").trimEnd() + "\n",
  );
}

const art = join(site, "public/images/arcade/abyssal-reel");
await sharp(join(root, "marketing/landscape.png"))
  .resize(1200, 675)
  .webp({ quality: 89 })
  .toFile(art + ".webp");
// Preserve the entire dive scene. The extra water on the left sits behind the headline.
await sharp(join(root, "marketing/source/key-landscape.png"))
  .resize(1280, 720)
  .extend({ left: 700, extendWith: "mirror" })
  .webp({ quality: 89 })
  .toFile(art + "-wide.webp");
