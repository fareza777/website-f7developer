import { expect, test } from "@playwright/test";

test("Vesperrift supports two thumbs, cancellation and a returning player", async ({
  page,
  context,
}, info) => {
  test.skip(info.project.name !== "mobile", "Touch input only");
  test.setTimeout(120000);
  const url = "/play/vesperrift/";
  await page.setViewportSize({ width: 844, height: 390 });
  await page.goto(url);
  const frame = page.frameLocator("iframe");
  const control = (name: string) => frame.locator("[data-do=" + name + "]");
  await expect(page.locator("iframe")).toHaveAttribute("tabindex", "0", {
    timeout: 45000,
  });
  await control("maps").tap();
  await control("region1").tap();
  await expect(control("maps")).toContainText("Thornwood");
  await page.reload();
  await expect(page.locator("iframe")).toHaveAttribute("tabindex", "0", {
    timeout: 45000,
  });
  await expect(control("maps")).toContainText("Thornwood");
  expect(
    await page.evaluate(() => localStorage.getItem("f7:recent")),
  ).toBeNull();
  await control("start").tap();
  const stick = frame.locator("#stick");
  const cast = frame.locator("#pad-cast");
  await expect(stick).toBeVisible({ timeout: 45000 });
  await expect(frame.locator("#task")).toHaveText("Thornwood");
  await frame.locator("#pad-focus").tap();
  await expect(frame.locator("#pad-focus")).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await frame.locator("#pad-pause").tap({ timeout: 6000 });
  await expect(control("mute")).toHaveAttribute("aria-label", "Mute sound");
  await control("controls").tap();
  await expect(frame.locator(".keys")).toContainText("Left stick");
  await expect(control("back")).toBeInViewport({ ratio: 0.99 });
  await control("back").tap();
  await control("resume").tap();
  await expect(frame.locator("#pad-focus")).toHaveAttribute(
    "aria-pressed",
    "false",
  );
  const session = await context.newCDPSession(page);
  const center = async (selector: string, id: number) => {
    const r = await frame.locator(selector).boundingBox();
    if (!r) throw Error("Missing control " + selector);
    return { x: r.x + r.width / 2, y: r.y + r.height / 2, id };
  };
  const left = await center("#stick", 1);
  const right = await center("#pad-cast", 2);
  const count = await frame.locator("#count").innerText();
  await session.send("Input.dispatchTouchEvent", {
    type: "touchStart",
    touchPoints: [left, right],
  });
  await session.send("Input.dispatchTouchEvent", {
    type: "touchMove",
    touchPoints: [
      { ...left, y: left.y - 34 },
      { ...right, x: right.x - 42 },
    ],
  });
  await expect(stick).toHaveClass(/pressed/);
  await expect(cast).toHaveClass(/pressed/);
  await expect(stick.locator("i")).toHaveCSS("transform", /matrix/);
  await expect(frame.locator("#count")).not.toHaveText(count);
  await session.send("Input.dispatchTouchEvent", {
    type: "touchCancel",
    touchPoints: [],
  });
  await expect(frame.locator("[data-pad].pressed")).toHaveCount(0);
  await expect(stick.locator("i")).toHaveCSS("transform", "none");
});
