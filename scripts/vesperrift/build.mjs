// Run manually against the studio's Vesperrift 1.2 checkout with npm ci installed.
// The website itself only needs the checked-in output, never the external checkout.
import { readFileSync, writeFileSync, existsSync, realpathSync } from "node:fs";
import { resolve, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { createRequire } from "node:module";
import sharp from "sharp";

if (!process.argv[2]) throw Error("Pass the Vesperrift source directory");
const root = realpathSync(process.argv[2]);
const here = fileURLToPath(new URL(".", import.meta.url));
const site = resolve(here, "../..");
const outDir = join(site, "public/arcade/vesperrift");
const fromGame = createRequire(join(root, "package.json"));
if (fromGame("./package.json").name !== "vesperrift") throw Error("Wrong game");
const { build, normalizePath } = await import(
  pathToFileURL(fromGame.resolve("vite"))
);
const read = (file) => readFileSync(file, "utf8");
const source = normalizePath(join(root, "src"));
const edits = new Map([
  [
    "portal.js",
    [
      [
        /^[\s\S]*?(?=const key = "vesperrift.v1")/,
        "export function initPortal() {}\nexport function gameplay() {}\n",
      ],
    ],
  ],
  [
    "main.js",
    [
      [
        'import "./style.css";',
        'import "./style.css";\nimport "f7-touch.css";\nimport { install } from "f7-controls";',
      ],
      [
        "layout();",
        'layout();\nconst pad = install(() => game, () => show("pause"));',
      ],
      ["state = next;", "pad.reset();\n  state = next;"],
      [
        "screen(next, game, profile, arg);",
        "screen(next, game, profile, arg);\n  pad.screen(next);",
      ],
      ["function lock() {", "function lock() {\n  if (pad.touch) return;"],
      [
        "if (b && !b.disabled) action(",
        "if (b?.dataset.do && !b.disabled) action(",
      ],
      [
        'if (state === "play") show("pause");\n  quiet(true);',
        'pad.reset();\n  if (state === "play") setTimeout(() => {\n    if (state === "play" && !document.hasFocus()) show("pause");\n  }, 200);\n  quiet(true);',
      ],
      [
        "if (!document.hasFocus() || document.hidden)",
        "if ((!pad.touch && !document.hasFocus()) || document.hidden)",
      ],
    ],
  ],
  [
    "combat.js",
    [
      [
        "antialias: true,",
        'antialias: !matchMedia("(pointer: coarse)").matches,',
      ],
      [
        "this.scale = 1;",
        'this.scale = matchMedia("(pointer: coarse)").matches ? 0.95 : 1;',
      ],
      [
        "this.cam.fov = 70 - zoom",
        "this.cam.fov = (this.cam.aspect < 1 ? 88 : 70) - zoom",
      ],
      [
        'const x = h("D") - h("A"),',
        'const x = h("D") - h("A") + (this.stickX || 0),',
      ],
      ['z = h("S") - h("W") ||', 'z = h("S") - h("W") + (this.stickY || 0) ||'],
    ],
  ],
  [
    "world.js",
    [
      [
        "sun.shadow.mapSize.setScalar(2048);",
        'sun.shadow.mapSize.setScalar(matchMedia("(pointer: coarse)").matches ? 1024 : 2048);',
      ],
    ],
  ],
]);

if (existsSync(outDir) && realpathSync(outDir) !== outDir)
  throw Error("Unexpected distribution path");
await build({
  root,
  base: "./",
  build: { outDir, emptyOutDir: true, sourcemap: false },
  plugins: [
    {
      name: "f7-standalone",
      enforce: "pre",
      resolveId(id) {
        if (id === "f7-controls") return join(here, "controls.js");
        if (id === "f7-touch.css") return join(here, "touch.css");
      },
      transform(code, id) {
        for (const [file, replacements] of edits) {
          if (normalizePath(id) !== source + "/" + file) continue;
          for (const [search, replacement] of replacements) {
            if (
              typeof search === "string"
                ? !code.includes(search)
                : !search.test(code)
            )
              throw Error(
                "Vesperrift adapter no longer matches " +
                  file +
                  " at " +
                  search,
              );
            code = code.replace(search, () => replacement);
          }
          edits.delete(file);
          return code;
        }
      },
      generateBundle(_, bundle) {
        if (edits.size)
          throw Error("Missing game modules " + [...edits.keys()]);
        for (const file of Object.values(bundle))
          if (file.type === "chunk" && /crazygames/i.test(file.code))
            throw Error("Portal SDK leaked into standalone build");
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
const notices = [
  "three",
  "@fontsource/cinzel",
  "@fontsource/barlow-condensed",
  "@fontsource/cormorant-garamond",
].map((pkg) => pkg + "\n" + read(join(root, "node_modules", pkg, "LICENSE")));
writeFileSync(join(outDir, "licenses.txt"), notices.join("\n\n"));
const cover = join(site, "public/images/arcade/vesperrift");
await sharp(join(root, "media/cover-landscape.jpg"))
  .resize(1200, 675)
  .webp({ quality: 88 })
  .toFile(cover + ".webp");
await sharp(join(root, "public/vesper.webp"))
  .resize(1980, 720, { position: "north" })
  .webp({ quality: 88 })
  .toFile(cover + "-wide.webp");
