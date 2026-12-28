import { test, expect, type Page } from "@playwright/test";
import { webGames, playPath } from "../../src/lib/arcade";

const controls: Record<string, string[]> = {
  crushyard: ["#stick", "#raise", "#lower", "#mag", "#ram", "#action", "#settings"],
  mawtide: [
    "[data-go=pause]",
    "[data-key=sonar]",
    "[data-key=dash]",
    "[data-key=skill]",
    "[data-key=bite]",
  ],
  coldchain: [
    "#wheel",
    "#fork-slider",
    "[data-hold=KeyW]",
    "[data-hold=KeyS]",
    "[data-hold=align]",
    "[data-hold=door]",
    "[data-hold=view]",
    ".toolbar [data-action=pause]",
    ".toolbar [data-action=shop]",
    ".toolbar [data-action=sound]",
  ],
  craneport: [
    "#joystick",
    "#hoist",
    "#taplock",
    "#align",
    "#camera",
    "#pause",
    "#settings",
    "#audio",
    "#upgrades",
    "#boosts",
  ],
  packflow: [
    "#stick",
    "[data-do=action]",
    "[data-do=tablet]",
    "[data-do=sound]",
    "[data-do=pause]",
    "[data-do=build]",
    "[data-do=supply]",
    "[data-do=crane]",
  ],
  "grime-and-gleam-3d": [
    "#btn-rot-left",
    "#btn-rot-right",
    "#btn-fan-angle",
    "#btn-radar",
    "#btn-shop",
    "#btn-contracts",
  ],
  "baggage-x": [
    ".gate:nth-child(1) .switch",
    ".gate:nth-child(2) .switch",
    ".reject",
    ".shop-open",
    ".zoom",
    ".mute",
  ],
  "abyssal-reel": [
    "joystick",
    "[data-action=fire]",
    "[data-action=sonar]",
    "[data-action=return]",
    "#leftBtns [data-action=index]",
    ".tools [data-action=pause]",
    ".tools [data-action=audio]",
  ],
  "solar-raft": [
    "stick",
    "port",
    "starboard",
    "build",
    "contract",
    "settings",
    "sound",
  ],
  blacktide: [
    "pad-stick",
    "pad-lamp",
    "pad-route",
    "pad-heal",
    "pad-pause",
    "pad-aim",
    "pad-fire",
    "pad-evade",
    "pad-pulse",
    "pad-reload",
  ],
  dreadbell: [
    "db-stick",
    "db-guard",
    "db-strike",
    "db-heavy",
    "db-roll",
    "db-lock",
    "db-pause",
    "db-map",
    "supplies",
  ],
  "stormbound-rescue": [
    "stick",
    "turbo",
    "target",
    "scan",
    "charts",
    "sound",
    "pause",
  ],
  vesperrift: [
    "#stick",
    "#pad-cast",
    "#pad-dash",
    "#pad-jump",
    "#pad-swap",
    "#pad-focus",
    "#pad-pause",
    "#spell",
    "#heal",
    "#ammo",
  ],
  "core-sweep": [
    "#stick",
    "[data-do=use]",
    "[data-do=scan]",
    "[data-do=foam]",
    "[data-do=pause]",
  ],
  "volt-core": [".pausebtn", ".tdash", ".tarc", ".tfire"],
  "mutant-meltdown": ["#vac", "#dash", "#jump", "#pause", "#dna"],
  flareguard: [".wavebtn", ".hud-top [aria-label=Pause]", ".spell.power"],
  "tornado-scale-3d": [
    "radar-wrap",
    "btn-shop",
    "btn-rebirth",
    "btn-skins",
    "btn-ach",
    "btn-daily",
    "btn-settings",
    "btn-dash",
    "btn-ad-cash",
    "btn-od",
    "btn-ad-od",
  ],
  "corebreaker-3d": [
    "log",
    "rush",
    "skills",
    "vault",
    "mute",
    "pause",
    "helios",
    "pulse",
    "play",
    "boosts",
    "upgrades",
  ],
  "harvest-pit-3d": [
    "btn-blueprints",
    "btn-barrel",
    "btn-logbook",
    "btn-daily",
    "btn-achievements",
    "btn-mute",
    "btn-settings",
    "btn-overdrive",
    "btn-upgrades",
    "joystick-base",
    "btn-mobile-auto",
    "btn-mobile-skill",
    "btn-mobile-jump",
    "btn-mobile-harvest",
  ],
  "chop-and-build": [
    "btn-daily",
    "btn-ach",
    "btn-settings",
    "btn-pause",
    "btn-upgrades",
    "btn-overdrive",
    "btn-view",
    "btn-boost",
    "btn-floor",
    "btn-rebirth",
    "quest-pill",
  ],
};

const menus: Record<string, [string, string]> = {
  crushyard: ["#settings", "#close"],
  mawtide: ["[data-go=pause]", "[data-go=resume]"],
  coldchain: ["[data-action=pause]", ".modal-actions [data-action=back]"],
  craneport: ["#pause", "#resume"],
  packflow: ["[data-do=tablet]", ".hub [data-do=close]"],
  "grime-and-gleam-3d": ["#btn-shop", "#btn-close-shop"],
  "baggage-x": [".shop-open", ".shop:has(.buy) header .close"],
  "abyssal-reel": [
    ".tools [data-action=pause]",
    ".pause .stack [data-action=close]",
  ],
  "solar-raft": ["#settings", "#actions button:first-child"],
  blacktide: ["#pad-pause", "#overlay.pause #choices button:first-child"],
  dreadbell: ["#db-pause", "#menu:not([hidden]) #options button:first-child"],
  "stormbound-rescue": ["#pause", "[data-act=resume]"],
  vesperrift: ["#pad-pause", "[data-do=resume]"],
  "core-sweep": ["[data-do=pause]", "[data-do=resume]"],
  "volt-core": [".pausebtn", "#pause.on [data-act=resume]"],
  "mutant-meltdown": ["#pause", "#panel.pause #go"],
  flareguard: [".hud-top [aria-label=Pause]", ".screen.veil.on .pbtn.primary"],
  "tornado-scale-3d": ["#btn-shop", "#shop-close"],
  "corebreaker-3d": ["#pause", "#panel.pause [data-action=resume]"],
  "harvest-pit-3d": ["#btn-upgrades", "#btn-close-upgrades"],
  "chop-and-build": ["#btn-upgrades", "#modal-close"],
};

async function checkControls(page: Page, ids: string[]) {
  await expect(page.locator(".fullscreen-toggle")).toBeInViewport({
    ratio: 0.99,
  });
  await expect(page.locator("iframe")).toBeInViewport({ ratio: 0.99 });
  await expect
    .poll(
      () =>
        page
          .frameLocator("iframe")
          .locator("body")
          .evaluate((body, names) => {
            const doc = body.ownerDocument;
            const problems: string[] = [];
            const rects: DOMRect[] = [];
            for (const id of names) {
              const el = /^[\w-]+$/.test(id)
                ? doc.getElementById(id)
                : doc.querySelector(id);
              if (!el) {
                problems.push(id + " missing");
                continue;
              }
              const r = el.getBoundingClientRect();
              if (
                r.width < 30 ||
                r.height < 30 ||
                r.left < 0 ||
                r.top < 0 ||
                r.right > innerWidth + 0.5 ||
                r.bottom > innerHeight + 0.5
              )
                problems.push(id + " clipped or too small");
              if (
                !el.contains(
                  doc.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2),
                )
              )
                problems.push(id + " blocked");
              if (
                rects.some(
                  (t) =>
                    Math.min(t.right, r.right) - Math.max(t.left, r.left) > 2 &&
                    Math.min(t.bottom, r.bottom) - Math.max(t.top, r.top) > 2,
                )
              )
                problems.push(id + " overlaps");
              rects.push(r);
            }
            return problems;
          }, ids),
      { timeout: 6000 },
    )
    .toEqual([]);
}

test("landscape phones can launch the featured game and read its controls", async ({
  page,
}, info) => {
  test.skip(info.project.name !== "mobile", "Touch input only");
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  for (const [width, height] of [[568, 274], [800, 360], [932, 430]]) {
    await page.setViewportSize({ width, height });
    for (const selector of [".play-now", ".guide-open", ".game-like", ".favorite"]) {
      const button = page.locator(".spot-actions " + selector);
      await expect(button).toBeInViewport({ ratio: 0.99 });
      expect(await button.evaluate((el) => el.scrollWidth - el.clientWidth))
        .toBeLessThanOrEqual(1);
    }
  }
  await page.locator(".spot-actions .guide-open").tap();
  await expect(page.getByRole("dialog")).toContainText(webGames[0].tip);
});

test.describe("touch player", () => {
  test.use({ deviceScaleFactor: 1 });
  for (const game of webGames.filter((item) => item.slug in controls)) {
    test(
      game.name + " keeps controls usable during fullscreen and rotation",
      async ({ page }, info) => {
        test.skip(info.project.name !== "mobile", "Touch input only");
        test.setTimeout(140000);
        const errors: string[] = [];
        page.on("pageerror", (e) => errors.push(e.message));
        await page.setViewportSize({ width: 360, height: 656 });
        await page.goto(playPath(game), { waitUntil: "domcontentloaded" });
        const iframe = page.locator("iframe");
        await expect(iframe).toHaveAttribute("tabindex", "0", {
          timeout: 45000,
        });
        const frame = page.frameLocator("iframe");
        const start = frame.locator(game.start);
        if (game.slug === "stormbound-rescue") {
          await frame.locator("#turbo").tap();
          await expect(frame.locator("#helm")).toHaveClass(/sailing/);
        } else {
          await checkControls(page, [game.start]);
          if (game.slug === "mawtide") {
            // Start a dive with the button visible but the player bar scrolled away.
            await page.evaluate(() =>
              window.scrollTo({ top: 120, behavior: "instant" }),
            );
          }
          await start.tap();
          if (game.slug === "corebreaker-3d")
            await expect(start).toHaveClass(/active/);
          else await expect(start).toBeHidden();
        }
        const ids = controls[game.slug];
        if (game.slug === "dreadbell")
          await expect(frame.locator("#hud")).toBeVisible({ timeout: 90000 });
        const shot = async (name: string) => {
          await checkControls(page, ids);
          await page.screenshot({
            path: "artifacts/mobile-" + game.slug + "-" + name + ".jpg",
            scale: "css",
          });
        };
        await shot("redmi");
        const [open, close] = menus[game.slug];
        await frame.locator(open).tap();
        const dismiss = frame.locator(close);
        await expect(dismiss).toBeInViewport({ ratio: 0.99 });
        await dismiss.tap();
        await expect(dismiss).not.toBeInViewport();
        // Chromium cannot resize a native fullscreen window on the host.
        await page.setViewportSize({ width: 800, height: 360 });
        await page
          .getByRole("button", { name: "Fullscreen", exact: true })
          .tap();
        await expect(page.locator(".player")).toHaveClass(/expanded/);
        await shot("wide");
        await page
          .getByRole("button", { name: "Exit fullscreen", exact: true })
          .tap();
        await expect(page.locator(".player")).not.toHaveClass(/expanded/);
        await page.setViewportSize({ width: 568, height: 274 });
        await shot("compact");
        await page.setViewportSize({ width: 320, height: 568 });
        await shot("narrow");
        // A browser without the native fullscreen API still has a reachable exit.
        await page.locator(".player").evaluate((el) =>
          Object.defineProperty(el, "requestFullscreen", {
            value: undefined,
          }),
        );
        await page.locator(".fullscreen-toggle").tap();
        await expect(page.locator(".player")).toHaveClass(/expanded/);
        await checkControls(page, ids);
        await page.setViewportSize({ width: 656, height: 320 });
        await checkControls(page, ids);
        await page
          .getByRole("button", { name: "Exit fullscreen", exact: true })
          .tap();
        await expect(page.locator(".player")).not.toHaveClass(/expanded/);
        expect(errors).toEqual([]);
      },
    );
  }
});
