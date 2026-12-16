import { expect, test } from "@playwright/test";

test("Stormbound Rescue can steer, boost, cancel and return with saved audio settings", async ({
  page,
  context,
}, info) => {
  test.skip(info.project.name !== "mobile", "Multi-touch check");
  test.setTimeout(100000);
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  const textures = new Set<string>();
  page.on("request", (req) => {
    const path = new URL(req.url()).pathname;
    if (
      path.includes("/arcade/stormbound-rescue/assets/") &&
      path.endsWith(".webp")
    )
      textures.add(path);
  });
  await page.goto("/play/stormbound-rescue/");
  const ready = () =>
    expect(page.locator("iframe")).toHaveAttribute("tabindex", "0", {
      timeout: 40000,
    });
  await ready();
  expect(textures.size).toBe(4);
  for (const path of textures) expect(path).toContain("-small-");
  const f = page.frameLocator("iframe");
  const helm = f.locator("#helm");
  const stick = f.locator("#stick");
  const session = await context.newCDPSession(page);
  const point = async (id: number, selector: string, x: number, y: number) => {
    const r = await f.locator(selector).boundingBox();
    if (!r) throw new Error("Invisible " + selector);
    return { id, x: r.x + x * r.width, y: r.y + y * r.height };
  };
  const steer = await point(1, "#stick", 0.76, 0.15);
  const boost = await point(2, "#turbo", 0.5, 0.5);
  await session.send("Input.dispatchTouchEvent", {
    type: "touchStart",
    touchPoints: [steer],
  });
  await session.send("Input.dispatchTouchEvent", {
    type: "touchStart",
    touchPoints: [steer, boost],
  });
  await expect(f.locator("#starboard")).toHaveClass(/hot/);
  await expect
    .poll(async () => Number(await helm.getAttribute("data-speed")))
    .toBeGreaterThan(12);
  await expect
    .poll(async () => Math.abs(Number(await helm.getAttribute("data-rate"))))
    .toBeGreaterThan(1);
  await session.send("Input.dispatchTouchEvent", {
    type: "touchCancel",
    touchPoints: [],
  });
  await expect(f.locator("#starboard")).not.toHaveClass(/hot/);
  await expect(stick).not.toHaveAttribute("style", /--x/);
  await f.locator("#scan").tap();
  await expect(f.locator("#scan")).toHaveClass(/cooldown/);
  await f.locator("#sound").tap();
  await expect(f.locator("#sound")).toHaveAttribute("aria-pressed", "false");
  await f.locator("#charts").tap();
  await expect(f.locator("#dialog")).toBeVisible();
  await page.reload();
  await ready();
  await expect(f.locator("#sound")).toHaveAttribute("aria-pressed", "false");
  await expect(helm).not.toHaveClass(/sailing/);
  expect(errors).toEqual([]);
});
