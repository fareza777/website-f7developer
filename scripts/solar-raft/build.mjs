// Build the local-only F7 edition from a Solar Raft checkout with npm ci installed.
import { createRequire } from "node:module";
import { existsSync, realpathSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import sharp from "sharp";

if (!process.argv[2]) throw Error("Pass the Solar Raft source directory");
const root = realpathSync(process.argv[2]);
const game = createRequire(join(root, "package.json"));
if (game("./package.json").name !== "solar-raft-survival")
  throw Error("Wrong game");
const { build, normalizePath } = await import(
  pathToFileURL(game.resolve("vite"))
);
const here = fileURLToPath(new URL(".", import.meta.url));
const site = resolve(here, "../..");
const outDir = join(site, "public/arcade/solar-raft");
if (existsSync(outDir) && realpathSync(outDir) !== outDir)
  throw Error("Unexpected distribution path");
const source = normalizePath(join(root, "src"));
const changes = new Map([
  [
    "sound.ts",
    [
      [
        /type Settings = \{ muteAudio: boolean \}[\s\S]*$/,
        `export class PortalBridge {
      async init() {}
      play() {}
      celebrate() {}
    }`,
      ],
    ],
  ],
  [
    "main.ts",
    [
      [
        "window.addEventListener('blur', away)",
        `window.addEventListener('blur', () => {
      // The F7 fullscreen button briefly takes focus from the game.
      resetInputs()
      sound.volume(true)
      setTimeout(() => {
        if (!document.hasFocus() || document.hidden) away()
        else if (playing()) sound.volume(false)
      }, 250)
    })`,
      ],
      [
        "  $('ui').innerHTML =",
        "  document.documentElement.dataset.bootError='1'\n  $('ui').innerHTML =",
      ],
    ],
  ],
]);
await build({
  root,
  base: "./",
  build: { outDir, emptyOutDir: true, sourcemap: false },
  plugins: [
    {
      name: "solar-raft-f7",
      enforce: "pre",
      transform(code, id) {
        for (const [file, edits] of changes) {
          if (normalizePath(id) !== source + "/" + file) continue;
          for (const [pattern, edit] of edits) {
            if (
              typeof pattern === "string"
                ? !code.includes(pattern)
                : !pattern.test(code)
            )
              throw Error("Update Solar Raft adapter for " + file);
            code = code.replace(pattern, () => edit);
          }
          changes.delete(file);
          return code;
        }
        if (normalizePath(id) === source + "/style.css")
          return code + "\n" + readFileSync(join(here, "embed.css"), "utf8");
      },
      generateBundle(_, bundle) {
        if (changes.size) throw Error("Missing Solar Raft modules");
        for (const file of Object.values(bundle))
          if (file.type === "chunk" && /crazygames/i.test(file.code))
            throw Error("Portal code in F7 build");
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
const artwork = join(site, "public/images/arcade/solar-raft");
await sharp(join(root, "submission/covers/landscape.jpg"))
  .resize(1200, 675)
  .webp({ quality: 89 })
  .toFile(artwork + ".webp");
// The panoramic illustration is checked in separately and survives game rebuilds.
if (process.argv[3])
  await sharp(process.argv[3])
    .resize(1980, 720)
    .webp({ quality: 89 })
    .toFile(artwork + "-wide.webp");
