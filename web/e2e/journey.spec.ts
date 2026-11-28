import { expect, test } from "@playwright/test";

test("home page provides a readable route to all four eras", async ({ page }) => {
  await page.goto("/");

  await expect(
    page.getByRole("heading", { name: "Every champion begins somewhere." }),
  ).toBeVisible();

  for (const [label, href] of [
    ["AADI", "/aadi"],
    ["VIRASAT", "/virasat"],
    ["UDAAN", "/udaan"],
    ["VIJAY", "/vijay"],
  ]) {
    await expect(page.getByRole("link", { name: new RegExp(label) }).first()).toHaveAttribute(
      "href",
      href,
    );
  }
});

test("all eras follow the story in order and expose their relevant features", async ({ page }) => {
  const eras = [
    { path: "/aadi", heading: "AADI", text: "Kalaripayattu" },
    { path: "/virasat", heading: "VIRASAT", text: "Past editions" },
    { path: "/udaan", heading: "UDAAN", text: "live scores" },
    { path: "/vijay", heading: "VIJAY", text: "LEADERBOARD" },
  ];
  const eraBackgrounds = new Set<string>();

  for (const era of eras) {
    await page.goto(era.path);
    await expect(page.getByRole("heading", { name: era.heading, exact: true })).toBeVisible();
    await expect(page.getByText(new RegExp(era.text, "i")).first()).toBeVisible();
    await expect(page.getByRole("navigation", { name: "Journey chapters" })).toBeVisible();
    eraBackgrounds.add(
      await page.locator(".era-experience").evaluate(
        (element) => getComputedStyle(element).backgroundColor,
      ),
    );
  }

  expect(eraBackgrounds.size).toBe(4);
});

test("all era pages fit mobile, tablet, and desktop viewports", async ({ page }) => {
  for (const width of [375, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const path of ["/aadi", "/virasat", "/udaan", "/vijay"]) {
      await page.goto(path, { waitUntil: "domcontentloaded" });
      const dimensions = await page.evaluate(() => ({
        documentWidth: document.documentElement.scrollWidth,
        viewportWidth: document.documentElement.clientWidth,
      }));

      expect(dimensions.documentWidth, `${path} at ${width}px`).toBeLessThanOrEqual(
        dimensions.viewportWidth,
      );
    }
  }
});

test("the skip link is visibly revealed on focus and first in keyboard order", async ({ page, browserName }) => {
  await page.goto("/");

  const skipLink = page.getByRole("link", { name: "Skip to main content" });
  if (browserName === "webkit") {
    await skipLink.focus();
  } else {
    await page.keyboard.press("Tab");
  }
  await expect(skipLink).toBeFocused();
  const bounds = await skipLink.boundingBox();
  expect(bounds?.y).toBeGreaterThanOrEqual(0);
});

for (const width of [320, 375, 768, 1024, 1440]) {
  test(`home layout fits a ${width}px viewport`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");

    const dimensions = await page.evaluate(() => ({
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: document.documentElement.clientWidth,
    }));

    expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);
    await expect(page.getByRole("navigation", { name: "URJA eras" })).toBeVisible();
  });
}

test("home layout remains usable in landscape", async ({ page }) => {
  await page.setViewportSize({ width: 844, height: 390 });
  await page.goto("/");

  const dimensions = await page.evaluate(() => ({
    documentWidth: document.documentElement.scrollWidth,
    viewportWidth: document.documentElement.clientWidth,
  }));

  expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);
  await expect(page.getByRole("link", { name: "Explore the journey" })).toBeVisible();
});
