// Use the reviewed, compressed art and audio but build the player from source.
import { cpSync, readFileSync, realpathSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

if (!process.argv[3])
  throw Error("Pass the Tidefall checkout and extracted HTML5 kit");
const root = realpathSync(process.argv[2]);
const kit = realpathSync(process.argv[3]);
const game = createRequire(join(root, "package.json"));
const menu = readFileSync(join(kit, "index.html"), "utf8");
if (
  game("./package.json").name !== "tidefall" ||
  !menu.includes("Tidefall: Mech Shooter")
)
  throw Error("Unexpected game or HTML5 kit");
const { build, normalizePath } = await import(
  pathToFileURL(game.resolve("vite"))
);
const outDir = fileURLToPath(
  new URL("../../public/arcade/tidefall/", import.meta.url),
);
const source = normalizePath(join(root, "src"));
await build({
  root,
  configFile: false,
  base: "./",
  publicDir: kit,
  build: {
    outDir,
    emptyOutDir: false,
    copyPublicDir: false,
    rollupOptions: { output: { entryFileNames: "assets/game.js" } },
  },
  plugins: [
    {
      name: "tidefall-f7",
      transformIndexHtml: {
        order: "pre",
        handler() {
          return menu
            .replace(
              /.*<script type="module".*<\/script>/,
              '<script type="module" src="/src/main.js"></script>',
            )
            .replace(/.*<link rel="stylesheet".*\n/, "")
            .replace(/(src|href)="\.\//g, '$1="/')
            .replace(/[ \t]+$/gm, "");
        },
      },
      transform(code, id) {
        if (normalizePath(id) === source + "/assets.js")
          return code
            .replaceAll("'/", "'./")
            .replace("kind+'.jpg'", "kind+'.webp'");
        if (normalizePath(id) !== source + "/main.js") return;
        // Only a mouse should capture the pointer. Touch previews must retain
        // access to the parent page's fullscreen and back controls.
        if (
          !code.includes("function capture(){") ||
          !code.includes("function fail(e){")
        )
          throw Error("Update Tidefall player hooks");
        return code
          .replace(
            "function capture(){",
            [
              "let useMouse = matchMedia('(pointer: fine)').matches",
              "window.addEventListener('pointerdown', event => { useMouse = event.pointerType === 'mouse' }, true)",
              "function capture(){ if (!useMouse) return;",
            ].join("\n"),
          )
          .replace(
            "function fail(e){",
            "function fail(e){document.documentElement.dataset.bootError = '1';",
          )
          .split("\n")
          .filter(
            (line) =>
              !line.includes("$('expand')") && !line.includes("key==='F8'"),
          )
          .join("\n")
          .replace("else if(key==='KeyP')", "if(key==='KeyP')")
          .replace("&&key!=='KeyF'", "")
          .replace(
            / {4}if\(photo\)\{[\s\S]*? {4}if\(!\$\('boot'\)/,
            "    if(!$('boot')",
          );
      },
    },
    {
      name: "tidefall-retry",
      transformIndexHtml(html) {
        return html.replace(
          /<(script type="module"|link rel="stylesheet")/g,
          '<$1 onerror="document.documentElement.dataset.bootError=1"',
        );
      },
    },
  ],
});
for (const name of [
  "art",
  "models",
  "sfx",
  "vo",
  "licenses",
  "icon.png",
  "mark.svg",
])
  cpSync(join(kit, name), join(outDir, name), { recursive: true });
const license = join(outDir, "licenses/meshoptimizer.txt");
writeFileSync(license, readFileSync(license, "utf8").replace(/\r\n/g, "\n"));
