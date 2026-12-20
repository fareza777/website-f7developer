import { expect, test } from "@playwright/test";
import { webGames } from "../../src/lib/arcade";

test("shared likes, independent bookmarks and ranking across two browsers", async ({
  page,
  browser,
  baseURL,
}, info) => {
  test.skip(
    !baseURL || !["127.0.0.1", "localhost"].includes(new URL(baseURL).hostname),
    "Use isolated local votes",
  );
  test.setTimeout(120000);
  const other = await browser.newPage({ baseURL });
  const game = webGames[0];
  const card = page.locator(".web-game").filter({ hasText: game.name });
  const heart = card.locator(".game-like");
  const second = other
    .locator(".web-game")
    .filter({ hasText: game.name })
    .locator(".game-like");
  let reads = 0;
  page.on("request", (request) => {
    if (new URL(request.url()).pathname === "/api/likes") reads++;
  });
  await page.goto("/");
  await expect(heart).toHaveText("0", { timeout: 15000 });
  expect(reads).toBe(1);
  await page.locator(".spot-actions .game-like").click();
  await expect(heart).toHaveText("1");
  await expect(heart).toHaveAttribute("aria-pressed", "true");
  await expect(card.locator(".favorite")).toHaveAttribute(
    "aria-pressed",
    "false",
  );
  await card.locator(".favorite").click();
  await expect(heart).toHaveText("1");
  await other.goto("/games/#most-liked");
  await expect(second).toHaveText("1");
  await expect(second).toHaveAttribute("aria-pressed", "false");
  await second.click();
  await expect(second).toHaveText("2");
  await page.goto("/games/#most-liked");
  await expect(heart).toHaveText("2");
  await expect(card.locator(".favorite")).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await expect(page.locator(".like-summary")).toContainText("2 likes");
  await expect(page.locator(".like-summary")).toContainText(
    `Latest like · ${game.name.split(":")[0]} ·`,
  );
  await expect(card.locator(".game-rank")).toHaveText("#01");
  if (game.desktop) {
    const device = await card.locator(".desktop-badge").boundingBox();
    const rank = await card.locator(".game-rank").boundingBox();
    expect(device!.y + device!.height).toBeLessThanOrEqual(rank!.y);
  }
  await card
    .locator("img")
    .evaluate((image: HTMLImageElement) => image.decode());
  await page.screenshot({
    path: "artifacts/likes-ranking-" + info.project.name + ".jpg",
    scale: "css",
  });
  await heart.click();
  await expect(heart).toHaveText("1");
  await other.getByRole("button", { name: "Refresh like counts" }).click();
  await expect(second).toHaveText("1");
  await expect(second).toHaveAttribute("aria-pressed", "true");
  await second.click();
  await expect(second).toHaveText("0");
  await other.close();
});

test("unavailable counts never block games and can be refreshed", async ({
  page,
}) => {
  await page.route(
    "**/api/likes",
    (route) => route.fulfill({ status: 503, json: { error: "unavailable" } }),
    { times: 1 },
  );
  await page.goto("/games/#most-liked");
  await expect(page.locator(".like-summary")).toContainText(
    "Likes unavailable",
  );
  await expect(page.locator(".web-game a")).toHaveCount(webGames.length);
  await page.getByRole("button", { name: "Refresh like counts" }).click();
  await expect(page.locator(".like-summary")).toContainText(/\d+ likes?/);
  await page.getByRole("button", { name: "Search games", exact: true }).click();
  const dialog = page.getByRole("dialog");
  await dialog.getByRole("button", { name: "Browser", exact: true }).click();
  await expect(dialog.getByRole("link")).toHaveCount(webGames.length);
  await dialog.getByRole("button", { name: "Android", exact: true }).click();
  await expect(dialog.getByRole("link")).toHaveCount(20);
});
