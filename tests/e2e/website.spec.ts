import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { webGames } from "../../src/lib/arcade";

test("homepage presents real products and loads all artwork without overflow", async ({
  page,
}, testInfo) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveAccessibleName(
    webGames[0].name,
  );
  for (const section of [
    "Web Games",
    "Android Games",
    "Apps & Tools",
    "Latest Updates",
  ])
    await expect(
      page.getByRole("heading", { name: section, exact: true }),
    ).toBeVisible();
  await expect(page.locator(".portfolio .section-heading h2")).toHaveText([
    "Apps & Tools",
    "Latest Updates",
  ]);
  // Scroll like a visitor so every lazy image enters the viewport on the way down.
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += innerHeight / 2) {
      window.scrollTo({ top: y, behavior: "instant" });
      await new Promise((resolve) => setTimeout(resolve, 50));
    }
  });
  await page.locator("footer").scrollIntoViewIfNeeded();
  await expect
    .poll(() =>
      page
        .locator("img")
        .evaluateAll(
          (images) =>
            images.filter(
              (image) =>
                !(image as HTMLImageElement).complete ||
                (image as HTMLImageElement).naturalWidth === 0,
            ).length,
        ),
    )
    .toBe(0);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
  expect(errors).toEqual([]);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await page.screenshot({
    path: `artifacts/home-${testInfo.project.name}.png`,
    fullPage: true,
  });
  await page.screenshot({
    path: `artifacts/preview-${testInfo.project.name}.png`,
  });
});

test("home hero comes alive where WebGL runs and keeps the static artwork otherwise", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  const renderer = await page.evaluate(() => {
    const gl = document.createElement("canvas").getContext("webgl");
    if (!gl) return "none";
    const info = gl.getExtension("WEBGL_debug_renderer_info");
    return String(
      gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER),
    );
  });
  const canAnimate =
    !/^none$|swiftshader|llvmpipe|softpipe|software|basic render/i.test(
      renderer,
    );
  await expect(page.locator(".hero-art")).toBeVisible();
  await expect(page.locator(".hero-living")).toHaveAttribute(
    "data-state",
    canAnimate ? "live" : "static",
  );
  if (canAnimate) {
    await page.locator(".hero").evaluate((el) =>
      window.scrollTo({
        top: el.getBoundingClientRect().top + window.scrollY + 95,
        behavior: "instant",
      }),
    );
    await expect
      .poll(() =>
        page
          .locator(".hero")
          .evaluate((hero) =>
            Number(hero.style.getPropertyValue("--hero-scroll")),
          ),
      )
      .toBeGreaterThan(0);
  }
  expect(errors).toEqual([]);
});

test("home hero stays still and fully readable with reduced motion", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.locator(".hero-word > span").last()).toHaveCSS(
    "transform",
    "none",
  );
  await expect(page.locator(".hero-actions")).toHaveCSS("opacity", "1");
  await expect(page.locator(".hero-living")).toHaveAttribute(
    "data-state",
    "static",
  );
});

test("catalogue filters combine with search, support empty states, and use official links", async ({
  page,
}) => {
  await page.goto("/games/");
  await expect(page.locator(".game-card")).toHaveCount(24);
  await page.getByRole("button", { name: "Role Playing", exact: true }).click();
  await expect(page.locator(".game-card")).toHaveCount(14);
  await page.getByRole("searchbox", { name: "Search games" }).fill("AEON");
  await expect(page.locator(".game-card")).toHaveCount(1);
  await page.getByRole("searchbox").fill("not-a-real-title");
  await expect(
    page.getByRole("heading", { name: "No matches this time." }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Clear filters" }).click();
  await expect(page.locator(".game-card")).toHaveCount(24);
  await page
    .getByRole("link", { name: "Discover Shardfall", exact: true })
    .click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Shardfall.",
  );
  await expect(
    page.getByRole("link", { name: "Get on Google Play", exact: true }),
  ).toHaveAttribute(
    "href",
    "https://play.google.com/store/apps/details?id=com.shardfall.shardfall",
  );
  await page
    .getByRole("button", {
      name: "Enlarge Shardfall screenshot 1",
      exact: true,
    })
    .click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.getByRole("button", { name: "Next screenshot" }).click();
  await expect(
    page
      .getByRole("dialog")
      .getByRole("img", { name: "Shardfall screenshot 2", exact: true }),
  ).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).not.toBeVisible();
});

test("product category deep links and release filters work", async ({
  page,
}) => {
  await page.goto("/products/?category=Apps");
  await expect(page.locator(".app-card")).toHaveCount(11);
  await expect(page.locator(".game-card")).toHaveCount(0);
  await expect(page.locator(".filter-button")).toHaveText([
    "All products",
    "Games",
    "Apps",
  ]);
  await page.getByRole("button", { name: "Games", exact: true }).click();
  await page.reload();
  await expect(page.locator(".game-card")).toHaveCount(24);
  await expect(page.locator(".app-card")).toHaveCount(0);
  await page
    .getByRole("navigation", { name: "Footer navigation" })
    .getByRole("link", { name: "Products", exact: true })
    .click();
  await expect(page.locator(".game-card")).toHaveCount(24);
  await expect(page.locator(".app-card")).toHaveCount(11);
  await page.goto("/updates/");
  await page.getByRole("button", { name: "App updates", exact: true }).click();
  await expect(page.locator(".update-card")).toHaveCount(1);
  await expect(page.locator(".update-card")).toContainText("AI Work Studio");
});

test("Latest Updates connects four browser guides to the right games", async ({
  page,
}) => {
  await page.goto("/#latest-updates");
  const latest = page.locator("#latest-updates");
  const stories = latest.locator(".update-link");
  await expect(stories).toHaveCount(4);
  const slugs = [
    "crushyard",
    "mawtide",
    "coldchain",
    "craneport",
    "packflow",
    "grime-and-gleam-3d",
    "baggage-x",
    "abyssal-reel",
    "tidefall",
    "solar-raft",
    "blacktide",
    "dreadbell",
    "sunspire-idle-rpg",
    "stormbound-rescue",
    "vesperrift",
    "core-sweep",
    "volt-core",
    "mutant-meltdown",
    "flareguard",
  ];
  const hrefs = slugs.map((slug) => `/updates/${slug}-launch/`);
  expect(
    await stories.evaluateAll((links) =>
      links.map((a) => a.getAttribute("href")),
    ),
  ).toEqual(hrefs.slice(0, 4));
  await stories.first().click();
  await expect(page).toHaveURL(/\/updates\/crushyard-launch\/$/);
  for (const [i, slug] of slugs.entries()) {
    if (i > 0) await page.goto(hrefs[i]);
    const guide = page.locator(".release-page");
    await expect(guide.locator(".release-tips li")).toHaveCount(3);
    await expect(guide.getByRole("link", { name: /^Play / })).toHaveAttribute(
      "href",
      `/play/${slug}/`,
    );
    await expect(guide.locator(".release-art img")).toHaveJSProperty(
      "naturalWidth",
      1980,
    );
    const image = await page
      .locator("meta[property='og:image']")
      .getAttribute("content");
    const url = new URL(image!, page.url());
    expect(url.pathname).toBe(`/images/arcade/${slug}.webp`);
    const version = webGames.find((game) => game.slug === slug)?.artworkVersion;
    expect(url.searchParams.get("v")).toBe(version ?? null);
  }
  await page.getByRole("link", { name: "All updates", exact: true }).click();
  await expect(page.locator(".update-card")).toHaveCount(slugs.length + 4);
  await page.getByRole("button", { name: "Web releases" }).click();
  await expect(page.locator(".update-card")).toHaveCount(slugs.length);
  await page
    .getByRole("searchbox", { name: "Search updates" })
    .fill("tower defense");
  await expect(page.locator(".update-card")).toHaveCount(1);
  await expect(page.locator(".update-card")).toContainText("Flareguard");
  await page.goto("/updates/shardfall-arena-story-update/");
  await expect(
    page.getByRole("link", { name: "View on Google Play" }),
  ).toHaveAttribute("href", /^https:\/\/play\.google\.com\//);
});

test("primary pages are accessible and mobile navigation supports the keyboard", async ({
  page,
}, testInfo) => {
  for (const route of [
    "/",
    "/games/",
    "/products/?category=Apps",
    "/studio/",
    "/updates/",
    "/updates/core-sweep-launch/",
    "/contact/",
    "/games/shardfall/",
  ]) {
    await page.goto(route);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
      `Overflow on ${route}`,
    ).toBe(true);
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    expect(
      results.violations.map((v) => ({
        id: v.id,
        nodes: v.nodes.map((n) => n.target),
      })),
      `Accessibility on ${route}`,
    ).toEqual([]);
  }
  if (testInfo.project.name === "mobile") {
    await page.getByRole("button", { name: "Open menu" }).click();
    await expect(
      page.getByRole("navigation", { name: "Mobile navigation" }),
    ).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("button", { name: "Open menu" })).toBeFocused();
    await page.getByRole("button", { name: "Open menu" }).click();
    await page
      .getByRole("navigation", { name: "Mobile navigation" })
      .getByRole("link", { name: /Games/ })
      .click();
    await expect(page).toHaveURL(/\/games\/$/);
    await expect(
      page.getByRole("navigation", { name: "Mobile navigation" }),
    ).not.toBeVisible();
  }
});

test("contact prepares a truthful, correctly addressed email draft", async ({
  page,
}) => {
  await page.goto("/contact/");
  await page.getByLabel("Your name", { exact: true }).fill("Alex & Morgan");
  await page
    .getByLabel("Email address", { exact: true })
    .fill("alex@example.com");
  await page
    .getByLabel("Your message", { exact: true })
    .fill("I need help with Shardfall & my saved game.");
  await page.getByRole("button", { name: "Prepare email" }).click();
  await expect(
    page.getByText("Your draft is ready.", { exact: true }),
  ).toBeVisible();
  const draft = await page
    .getByRole("link", { name: "open the draft", exact: true })
    .getAttribute("href");
  expect(draft).toContain("mailto:fajar.mreza@f7developer.com?");
  expect(decodeURIComponent(draft!)).toContain("Alex & Morgan");
  await expect(page.locator(".draft-status")).not.toContainText(
    "sent successfully",
  );
});

test("small phones and tablets keep primary layouts within the viewport", async ({
  page,
}, testInfo) => {
  test.skip(
    testInfo.project.name !== "desktop",
    "Additional viewport checks run once.",
  );
  for (const width of [320, 360, 768, 1024]) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of [
      "/",
      "/games/",
      "/products/?category=Apps",
      "/contact/",
      "/games/shadow-depths/",
      "/updates/",
      "/updates/mutant-meltdown-launch/",
    ]) {
      await page.goto(route);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth,
        ),
        `${route} at ${width}px`,
      ).toBe(true);
    }
  }
});

test("product catalogues are available before JavaScript loads", async ({
  browser,
}, testInfo) => {
  test.skip(
    testInfo.project.name !== "desktop",
    "Static HTML check runs once.",
  );
  const context = await browser.newContext({
    javaScriptEnabled: false,
    baseURL: testInfo.project.use.baseURL,
  });
  const page = await context.newPage();
  await page.goto("/games/");
  await expect(page.locator(".game-card")).toHaveCount(24);
  await page.goto("/products/");
  await expect(page.locator(".app-card")).toHaveCount(11);
  await expect(page.locator(".catalog-group > h2")).toHaveText([
    "Games",
    "Apps & Tools",
  ]);
  await context.close();
});
