import { test, expect } from "@playwright/test";

test("Crushyard loads only the requested preview on the launch guide", async ({
  page,
}, info) => {
  const seen = new Set<string>();
  page.on("request", (request) => {
    const path = new URL(request.url()).pathname;
    if (path.endsWith(".mp4")) seen.add(path);
  });
  await page.goto("/updates/crushyard-launch/");
  const preview = page.locator(".release-preview");
  await expect(preview.locator("img")).toBeVisible();
  expect(seen.size).toBe(0);
  await preview.getByRole("button").click();
  const video = preview.locator("video");
  await expect
    .poll(() => video.evaluate((v: HTMLVideoElement) => v.currentTime), {
      timeout: 15000,
    })
    .toBeGreaterThan(0);
  const orientation = info.project.name === "mobile" ? "portrait" : "landscape";
  expect([...seen]).toEqual([`/images/arcade/crushyard/${orientation}.mp4`]);
  await expect(video).toHaveJSProperty("duration", 19);
});

test("Crushyard pays out the first guided load and restores the balance", async ({
  page,
}) => {
  test.setTimeout(120000);
  await page.goto("/play/crushyard/");
  const player = page.locator("iframe");
  const game = page.frameLocator("iframe");
  await expect(player).toHaveAttribute("tabindex", "0", { timeout: 45000 });
  for (const stage of ["boot", "carry", "loaded"]) {
    await game.locator(`#hud.${stage} #action`).click({ timeout: 15000 });
  }
  await expect(game.locator("#pressureBox")).toBeVisible();
  await expect
    .poll(
      () =>
        page.evaluate(
          () => JSON.parse(localStorage.getItem("crushyard_v1") || "{}").loads,
        ),
      { timeout: 45000 },
    )
    .toBe(1);
  const balance = await page.evaluate(
    () => JSON.parse(localStorage.getItem("crushyard_v1")!).cash,
  );
  expect(balance).toBeGreaterThan(0);
  await page.reload();
  await expect(player).toHaveAttribute("tabindex", "0", { timeout: 45000 });
  await expect(game.locator("#cash")).toHaveText(
    "$" + balance.toLocaleString("en-US"),
  );
});
