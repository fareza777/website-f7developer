import { test, expect } from "@playwright/test";
import { webGames, playPath } from "../../src/lib/arcade";

test("spotlight, search and favorites work across pages", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".web-game")).toHaveCount(webGames.length);
  const feature = page.locator(".spotlight");
  await feature.getByRole("button", { name: "Next featured game" }).click();
  await expect(feature.getByRole("heading", { level: 1 })).toHaveAccessibleName(
    webGames[1].name,
  );
  await feature.getByRole("button", { name: "How to Play" }).click();
  await expect(page.getByRole("dialog")).toContainText(webGames[1].tip);
  await page.keyboard.press("Escape");
  await feature.locator(".favorite").click();
  await page.reload();
  await page.getByRole("button", { name: "Favorites", exact: true }).click();
  await expect(page.locator(".web-game")).toHaveCount(1);
  await expect(page.locator(".web-game")).toContainText(webGames[1].name);
  await page.locator(".web-game .favorite").click();
  await expect(page.locator(".shelf-empty")).toBeVisible();
  await page.getByRole("button", { name: "Search games", exact: true }).click();
  const dialog = page.getByRole("dialog");
  const input = dialog.getByRole("searchbox");
  await input.fill("harvest");
  await expect(dialog.getByRole("link").first()).toHaveAttribute(
    "href",
    "/play/harvest-pit-3d/",
  );
  await input.fill("shardfall");
  await expect(dialog.getByRole("link")).toHaveAttribute(
    "href",
    "/games/shardfall/",
  );
  await input.fill("unknown-xyz");
  await expect(dialog.getByRole("status")).toContainText("No games found");
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});

test.describe("WebGL player", () => {
  test.use({ deviceScaleFactor: 1 });
  test("a failed game script offers an immediate retry", async ({ page }) => {
    await page.route(
      "**/arcade/volt-core/assets/index-*.js",
      (route) => route.abort(),
      { times: 1 },
    );
    await page.goto("/play/volt-core/");
    const retry = page.getByRole("button", { name: "Try again" });
    await expect(retry).toBeVisible();
    await retry.click();
    await expect(page.locator("iframe")).toHaveAttribute("tabindex", "0", {
      timeout: 30000,
    });
    await expect(
      page.frameLocator("iframe").locator("#title.on [data-act=start]"),
    ).toBeVisible();
  });

  for (const game of webGames) {
    test(`${game.name} accepts input and enters gameplay`, async ({
      page,
      baseURL,
    }, testInfo) => {
      test.setTimeout(120000);
      await page.setViewportSize(
        testInfo.project.name === "mobile"
          ? { width: 390, height: 844 }
          : { width: 1024, height: 760 },
      );
      const errors: string[] = [];
      if (game.slug === "dreadbell" && testInfo.project.name === "desktop") {
        // A desktop may also have a touchscreen. It should retain its mouse controls.
        await page.addInitScript(() => {
          Object.defineProperty(navigator, "maxTouchPoints", { value: 10 });
        });
      }
      page.on("request", (request) => {
        if (!baseURL || !/^https?:/.test(request.url())) return;
        const url = new URL(request.url());
        if (url.origin === new URL(baseURL).origin) return;
        // Cloudflare injects Web Analytics into production HTML, including frames.
        if (
          new URL(baseURL).hostname === "f7developer.com" &&
          url.origin === "https://static.cloudflareinsights.com" &&
          url.pathname.startsWith("/beacon.min.js/") &&
          request.resourceType() === "script"
        )
          return;
        if (request.frame().parentFrame())
          errors.push("External game request " + request.url());
      });
      page.on("pageerror", (error) => errors.push(error.message));
      page.on("response", (response) => {
        if (response.status() >= 400 && response.url().includes("/arcade/"))
          errors.push(response.url());
      });
      if (game === webGames[0]) {
        await page.goto("/");
        await page.locator(".spot-actions .play-now").click();
        await expect(page).toHaveURL(playPath(game));
      } else {
        await page.goto(playPath(game), { waitUntil: "domcontentloaded" });
      }
      const mobile = testInfo.project.name === "mobile";
      if (mobile && game.desktop) {
        await expect(page.locator("iframe")).toHaveCount(0);
        await expect(page.locator(".loading-game")).toContainText(game.desktop);
        await page.setViewportSize({ width: 820, height: 390 });
        await page.getByRole("button", { name: "Open anyway" }).tap();
      }
      const frame = page.frameLocator("iframe");
      await expect(page.locator("iframe")).toHaveAttribute("tabindex", "0", {
        timeout: 90000,
      });
      const start = frame.locator(game.start);
      if (game.slug === "dreadbell") {
        await expect(frame.locator("#db-pad")).toHaveCount(mobile ? 1 : 0);
        await expect(frame.locator("#db-stick")).toHaveCount(mobile ? 1 : 0);
        expect(
          await frame
            .locator("body")
            .evaluate((el) =>
              el.ownerDocument
                .defaultView!.performance.getEntriesByType("resource")
                .some((r) => /\.(glb|ogg)$|\/view-[\w-]+\.js$/.test(r.name)),
            ),
        ).toBe(false);
      }
      await expect(page.locator("iframe")).toBeInViewport({ ratio: 0.8 });
      if (game.slug === "stormbound-rescue") {
        await expect(frame.locator("#objective")).toContainText("Rescue rafts");
        await frame.locator("#sound").click();
        expect(
          await page.evaluate(() => localStorage.getItem("f7:recent")),
        ).toBeNull();
        if (mobile) await frame.locator("#turbo").tap();
        else await page.keyboard.down("w");
        await expect(frame.locator("#helm")).toHaveClass(/sailing/);
        await expect(frame.locator("#helm")).not.toHaveAttribute("data-z", "0");
        if (!mobile) await page.keyboard.up("w");
        await frame.locator("#pause").click();
        await expect(frame.locator("[data-act=resume]")).toBeVisible();
      } else if (game.slug === "sky-paws") {
        if (mobile) {
          await expect(frame.locator("#stick")).toBeInViewport({ ratio: 0.99 });
          await frame.locator("#jump").tap();
        } else {
          await start.focus();
          await page.locator("iframe").focus();
          await page.keyboard.press("Space");
        }
        await frame.locator("[data-action=pause]").click();
        await expect(frame.locator("#veil")).toBeVisible();
      } else {
        if (game.slug === "core-sweep") {
          await frame.locator("[data-do=mute]").click();
          expect(
            await page.evaluate(() => localStorage.getItem("f7:recent")),
          ).toBeNull();
        }
        if (game.slug === "mawtide") {
          await frame.locator("[data-go=settings]").click();
          await expect(frame.locator("[data-volume=ambience]")).toHaveCount(1);
          await expect(frame.locator("[data-volume=effects]")).toHaveCount(1);
          await expect(frame.locator("[data-volume=music]")).toHaveCount(0);
          await expect(frame.locator("#ui")).toContainText(
            "MAWTIDE " + game.artworkVersion,
          );
          await frame.locator("[data-go=back]").first().click();
        }
        await expect(start).toBeVisible();
        if (mobile) await start.tap();
        else await start.click();
        if (game.slug === "dreadbell") {
          await expect(frame.locator("#hud")).toBeVisible({ timeout: 90000 });
          // WebGL compiles the first scene after the HUD opens.
          await expect(frame.locator("#quest small").first()).toHaveText(
            "The Toll Keeper",
            { timeout: 30000 },
          );
        }
        if (game.slug === "corebreaker-3d")
          await expect(start).toHaveClass(/active/, { timeout: 15000 });
        else await expect(start).toBeHidden({ timeout: 15000 });
        if (game.slug === "astra")
          await expect(frame.locator("#hud")).toContainText(/start wave/i);
        if (game.slug === "core-sweep")
          await expect(frame.locator("#location")).toContainText(
            /Cooling Hall/i,
          );
        if (game.slug === "volt-core")
          await expect(frame.locator(".hud .floor")).toHaveText("B1");
        if (game.slug === "mutant-meltdown")
          await expect(frame.locator("#hud")).toBeVisible();
        if (game.slug === "flareguard") {
          const horn = frame.locator(".hud.on .wavebtn.call");
          if (mobile) await horn.tap({ timeout: 15000 });
          else await horn.click({ timeout: 15000 });
          await expect(frame.locator(".stat.wave b")).toHaveText("1");
        }
      }
      await expect
        .poll(() => page.evaluate(() => localStorage.getItem("f7:recent")))
        .toBe(game.slug);
      if (!game.ready)
        expect(
          await frame
            .locator("canvas[data-engine]")
            .first()
            .evaluate((c) => !!(c as HTMLCanvasElement).getContext("webgl2")),
        ).toBeTruthy();
      await page.screenshot({
        path: `artifacts/played-${game.slug}-${testInfo.project.name}.jpg`,
        scale: "css",
      });
      if (game.slug === "mawtide") {
        await expect(frame.locator("#hud [data-key=bite]")).toBeVisible();
        await frame.locator("[data-go=pause]").click();
        await expect(frame.locator("[data-go=resume]")).toBeVisible();
        await expect
          .poll(() => page.evaluate(() => localStorage.getItem("mawtide:v1")))
          .toBeTruthy();
        await page.reload();
        await expect(page.locator("iframe")).toHaveAttribute("tabindex", "0", {
          timeout: 45000,
        });
        await expect(start).toHaveText("Continue");
        await start.click();
        await expect(frame.locator("#hud [data-key=bite]")).toBeVisible();
      }
      if (game.slug === "coldchain") {
        await expect(frame.locator("#route")).toContainText("Dock A1");
        await expect(frame.locator(".toolbar .fullscreen")).toBeHidden();
        // Drive straight up to the reefer. The forks start at pallet height.
        if (mobile) {
          await frame.locator("[data-hold=KeyW]").hover();
          await page.mouse.down();
        } else await page.keyboard.down("w");
        try {
          await expect(frame.locator("#hint")).toHaveClass(/good/, {
            timeout: 25000,
          });
        } finally {
          if (mobile) await page.mouse.up();
          else await page.keyboard.up("w");
        }
        if (mobile) await frame.locator("[data-hold=align]").tap();
        else await page.keyboard.press("Space");
        const route = frame.locator("#route");
        await expect(route).toContainText("Deep freeze 01", { timeout: 15000 });
        await expect(frame.locator("#thermal")).toBeVisible();
        await frame.locator("[data-action=pause]").click();
        await expect(frame.locator(".save-status")).toContainText("Local save");
        await page.reload();
        await expect(page.locator("iframe")).toHaveAttribute("tabindex", "0", {
          timeout: 90000,
        });
        await expect(start).toContainText("RESUME SHIFT");
        if (mobile) await start.tap();
        else await start.click();
        await expect(route).toContainText("Deep freeze 01");
        await expect(frame.locator("#pallet-name")).toHaveText("Medical vaccines");
      }
      if (game.slug === "craneport") {
        await expect(frame.locator("#ship")).toHaveText("Pacific Star");
        await expect(frame.locator("#count")).toHaveText("0 / 4");
        await frame.locator("#camera").click();
        await expect(frame.locator("#mode")).toHaveText("Overhead");
        await frame.locator("#pause").click();
        await expect(frame.locator("#resume")).toBeVisible();
        await frame.locator("#resume").click();
        if (!mobile) {
          // Work the first export and check that the earnings survive a new visit.
          const lower = async () => {
            await page.keyboard.down("e");
            try {
              await expect(frame.locator("#lock")).toHaveClass(/ready/, {
                timeout: 15000,
              });
            } finally {
              await page.keyboard.up("e");
            }
            await page.keyboard.press("Space");
          };
          await lower();
          await expect(frame.locator("#lock")).toContainText("Release");
          await frame.locator("#align").click();
          await expect(frame.locator("#align")).toContainText("Stop");
          await expect(frame.locator("#align")).toContainText("Auto-align", {
            timeout: 30000,
          });
          await lower();
          await expect(frame.locator("#count")).toHaveText("1 / 4");
          const cash = frame.locator("#cash");
          await expect(cash).not.toHaveText("$0");
          const earned = await cash.innerText();
          await page.reload();
          await expect(page.locator("iframe")).toHaveAttribute("tabindex", "0", {
            timeout: 30000,
          });
          await start.click();
          await expect(cash).toHaveText(earned);
        }
      }
      if (game.slug === "packflow") {
        await expect(frame.locator("#ticket")).toContainText("Electronics Box");
        const task = frame.locator("[data-do=action]");
        if (mobile) await task.tap();
        else await page.keyboard.press("Space");
        await expect(task).toContainText("Take Electronics Box", { timeout: 15000 });
        if (mobile) await task.tap();
        else await page.keyboard.press("Space");
        await expect(task).toContainText("Carry to pack station");
        await expect.poll(() => page.evaluate(() => JSON.parse(localStorage.getItem("packflow_v1") ?? "{}").stage)).toBe("place");
      }
      if (game.slug === "grime-and-gleam-3d") {
        await expect(frame.locator("#hud")).toBeVisible();
        await expect(frame.locator("#btn-fan-angle")).toHaveText("25°");
        await expect(frame.locator(".tool-btn")).toHaveCount(6);
        const fan = frame.locator("#btn-fan-angle");
        if (mobile) await fan.tap();
        else await page.keyboard.press("f");
        await expect(fan).toHaveText("40°");
        await expect
          .poll(
            () =>
              page.evaluate(() =>
                localStorage.getItem("grime_and_gleam_3d_v1"),
              ),
            { timeout: 25000 },
          )
          .toBeTruthy();
      }
      if (game.slug === "baggage-x") {
        const gate = frame.locator(".gate .switch").first();
        await expect(frame.locator(".wave b")).toHaveText("Wave 1");
        await expect(frame.locator(".reject")).toBeVisible();
        const initial = await gate.getAttribute("aria-pressed");
        if (mobile) await gate.tap();
        else await page.keyboard.press("1");
        await expect(gate).toHaveAttribute(
          "aria-pressed",
          String(initial !== "true"),
        );
        await expect
          .poll(
            () => page.evaluate(() => localStorage.getItem("baggage-x.v1")),
            { timeout: 25000 },
          )
          .toBeTruthy();
      }
      if (game.slug === "abyssal-reel") {
        await expect(frame.locator("#hud")).toBeVisible();
        await expect(frame.locator("#targetName")).toContainText("Chest");
        await expect(frame.locator(".reward:visible")).toHaveCount(0);
        await frame.locator("[data-action=fire]").focus();
        await page.keyboard.down("Space");
        try {
          await expect(frame.locator(".dock .wallet")).toContainText("95");
        } finally {
          await page.keyboard.up("Space");
        }
        await frame.locator("[data-action=buy-1]").click();
        await expect(frame.locator("[data-action=buy-1]")).toContainText(
          "Lv 1",
        );
      }
      if (game.slug === "tidefall") {
        await expect(frame.locator("#name")).toHaveText("Blackwater Pier");
        if (mobile) {
          expect(
            await frame
              .locator("#frame")
              .evaluate((el) => el.ownerDocument.pointerLockElement === null),
          ).toBe(true);
        } else {
          const locked = () =>
            frame
              .locator("#frame")
              .evaluate((el) => el.ownerDocument.pointerLockElement === el);
          await expect.poll(locked).toBe(true);
          await page.keyboard.press("Space");
          await expect(frame.locator("#hud")).toBeVisible();
          await page.keyboard.press("Tab");
          await expect(frame.locator("#title")).toHaveText("Paused");
          await expect.poll(locked).toBe(false);
          await frame.locator("#quit").click();
          await frame.locator("#missions .special").click();
          await expect(frame.locator("#name")).toHaveText("Iron Tempest");
          await page.keyboard.press("Tab");
          await expect.poll(locked).toBe(false);
        }
      }
      if (game.slug === "solar-raft") {
        await expect(frame.locator("#hud")).toBeVisible();
        await expect(frame.locator("#meters")).not.toHaveText("0 m");
        await frame.locator("#build").click();
        await frame.locator("#advanced").click();
        await expect(frame.locator("#parts [data-k]:visible")).toHaveCount(6);
        await frame.locator("#exitbuild").click();
        await frame.locator("#settings").click();
        await frame.getByRole("button", { name: /Save & return/ }).click();
        await expect(start).toContainText("CONTINUE");
        await page.reload();
        await expect(page.locator("iframe")).toHaveAttribute("tabindex", "0", { timeout: 45000 });
        await expect(start).toContainText("CONTINUE");
        await start.click();
        await expect(frame.locator("#hud")).toBeVisible();
        await expect(frame.locator("#meters")).not.toHaveText("0 m");
      }
      if (game.slug === "blacktide") {
        const canvas = frame.locator("#surface");
        await expect(frame.locator("#game")).toBeVisible();
        if (mobile) {
          await frame.locator("#pad-aim").tap();
          await expect(frame.locator("#pad-aim")).toHaveAttribute("aria-pressed", "true");
          await frame.locator("#pad-fire").tap();
          await expect(frame.locator("#cells")).toHaveText("09");
          await frame.locator("#pad-pause").tap();
          await expect(frame.locator("#overlay.pause")).toBeVisible();
        } else {
          await expect(frame.locator("#pad")).toHaveCount(0);
          await page.keyboard.press("p");
          await expect(frame.locator("#overlay.pause")).toBeVisible();
        }
        await expect
          .poll(() =>
            canvas.evaluate((el) => !el.ownerDocument.pointerLockElement),
          )
          .toBe(true);
      }
      if (game.slug === "dreadbell") {
        await expect(frame.locator("#hud")).toBeVisible();
        expect(
          await frame
            .locator("#scene")
            .evaluate((el) => !!(el as HTMLCanvasElement).getContext("webgl2")),
        ).toBeTruthy();
        if (!mobile) {
          await page.keyboard.press("p");
          await expect(frame.locator("#panel")).toContainText(
            "Drowned Causeway",
          );
          await expect
            .poll(() =>
              frame
                .locator("#scene")
                .evaluate((el) => !el.ownerDocument.pointerLockElement),
            )
            .toBe(true);
          await frame.getByRole("button", { name: "Resume" }).click();
          await expect(frame.locator("#hud")).toBeVisible();
          await page.keyboard.press("p");
          await expect(frame.locator("#menu")).toBeVisible();
        }
      }
      if (game.slug === "vesperrift") {
        const hud = frame.locator("#hud");
        const locked = () =>
          frame
            .locator("#view")
            .evaluate((el) => el.ownerDocument.pointerLockElement === el);
        await expect(hud).toBeVisible();
        await expect(frame.locator("#zone")).toContainText("Wave 01");
        if (mobile) {
          await frame.locator("#pad-swap").tap();
          await expect.poll(locked).toBe(false);
        } else {
          await expect.poll(locked).toBe(true);
          await page.keyboard.press("q");
        }
        await expect(frame.locator("#arm")).toHaveText("Frost Choir");
        if (mobile) await frame.locator("#pad-pause").tap();
        else await page.keyboard.press("p");
        await expect(frame.locator("[data-do=resume]")).toBeVisible();
        await expect.poll(locked).toBe(false);
      }
      if (!mobile && game.slug === "mutant-meltdown") {
        await page.keyboard.press("p");
        await expect(frame.locator("#panel.pause")).toBeVisible();
        await expect(frame.locator("body")).not.toHaveClass(/locked/);
      }
      if (!mobile && game.slug === "harvest-pit-3d") {
        const locked = () =>
          frame
            .locator("body")
            .evaluate((el) => !!el.ownerDocument.pointerLockElement);
        if (await locked()) await page.keyboard.press("l");
        await expect.poll(locked).toBe(false);
      }
      if (game === webGames[0] || game.slug === "vesperrift") {
        await page
          .getByRole("button", { name: "Fullscreen", exact: true })
          .click();
        await expect(page.locator(".player")).toHaveClass(/expanded/);
        if (game.slug === "vesperrift" || game.slug === "stormbound-rescue") {
          const rescue = game.slug === "stormbound-rescue";
          const resume = frame.locator(
            rescue ? "[data-act=resume]" : "[data-do=resume]",
          );
          if (mobile) await resume.tap();
          else await resume.click();
          await expect(frame.locator(rescue ? "#helm" : "#hud")).toBeVisible();
          if (mobile)
            await frame.locator(rescue ? "#pause" : "#pad-pause").tap();
          else await page.keyboard.press("p");
          await expect(resume).toBeVisible();
        }
        await page
          .getByRole("button", { name: "Exit fullscreen", exact: true })
          .click();
        await expect(page.locator(".player")).not.toHaveClass(/expanded/);
      }
      expect(errors).toEqual([]);
      if (mobile)
        await page.getByRole("link", { name: "Back to web games" }).tap();
      else await page.locator(".back-games").click();
      await expect(page).toHaveURL("/#web-games", { timeout: 30000 });
      const recent = page.getByRole("button", { name: "Recently played" });
      await expect(recent).toBeInViewport();
      if (mobile) await recent.tap();
      else await recent.click();
      await expect(recent).toHaveAttribute("aria-pressed", "true");
      await expect(page.locator(".web-game").first()).toContainText(game.name);
    });
  }
});
