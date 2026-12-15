import assert from "node:assert/strict";
import test from "node:test";
import {
  mkdirSync,
  mkdtempSync,
  rmdirSync,
  unlinkSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import {
  checkProductionSource,
  checkPublishedRoutes,
} from "../scripts/release-policy.mjs";

const production = {
  WORKERS_CI: "1",
  WORKERS_CI_BRANCH: "main",
  WORKERS_CI_COMMIT_SHA: "a".repeat(40),
};

test("F7 release only accepts a Workers Builds commit on main", () => {
  assert.throws(() => checkProductionSource({}), /deploy blocked/);
  assert.throws(() =>
    checkProductionSource({ ...production, WORKERS_CI: "0" }),
  );
  assert.throws(() =>
    checkProductionSource({ ...production, WORKERS_CI_BRANCH: "preview" }),
  );
  assert.throws(() =>
    checkProductionSource({ ...production, WORKERS_CI_COMMIT_SHA: "" }),
  );
  assert.doesNotThrow(() => checkProductionSource(production));
});

test("an old export cannot pass just because all its remaining links work", (t) => {
  const root = mkdtempSync(join(tmpdir(), "f7-release-"));
  t.after(() => {
    for (const path of ["updates/index.html", "sitemap.xml", "index.html"])
      unlinkSync(join(root, path));
    rmdirSync(join(root, "updates"));
    rmdirSync(root);
  });
  mkdirSync(join(root, "updates"));
  writeFileSync(
    join(root, "updates/index.html"),
    "<main>Earlier releases</main>",
  );
  writeFileSync(join(root, "sitemap.xml"), "<urlset/>");
  writeFileSync(join(root, "index.html"), "<main>Six games</main>");
  assert.throws(() => checkPublishedRoutes(root), /Latest Updates/);
  writeFileSync(
    join(root, "index.html"),
    '<section id="latest-updates"></section>',
  );
  assert.throws(() => checkPublishedRoutes(root), /core-sweep/);
});
