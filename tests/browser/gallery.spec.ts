import { test, expect } from "@playwright/test";
test("project lightbox, category filters and studio tabs render correctly", async ({
  page,
}) => {
  await page.goto("/category/kitchen/");
  await expect(page.getByRole("button", { name: "Demo access" })).toBeEnabled();
  await expect(
    page.getByRole("heading", { name: "Kitchen", exact: true }),
  ).toBeVisible();
  await expect(page.getByRole("article")).toHaveCount(5);
  await page.screenshot({
    path: "artifacts/category-desktop.png",
    fullPage: true,
  });
  await page.getByRole("button", { name: "Filters", exact: true }).click();
  await page
    .getByRole("combobox", { name: "Filter by designer" })
    .selectOption("v2");
  await expect(page.getByRole("article")).toHaveCount(1);
  await page
    .getByRole("button", { name: "Clear filters", exact: true })
    .click();
  await page
    .getByLabel("Search designs", { exact: true })
    .fill("no-such-space");
  await expect(
    page.getByRole("heading", { name: "A fresh perspective awaits." }),
  ).toBeVisible();
  await page.goto("/design/aurelia-marble-kitchen/");
  await expect(
    page.getByRole("heading", { name: "Aurelia Marble Kitchen", exact: true }),
  ).toBeVisible();
  await page.screenshot({
    path: "artifacts/design-desktop.png",
    fullPage: true,
  });
  await page.getByRole("button", { name: "Open full-screen image" }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  const first = await dialog.locator("img").getAttribute("src");
  await dialog.getByRole("button", { name: "Next image" }).click();
  await expect(dialog.locator("img")).not.toHaveAttribute("src", first!);
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await page.goto("/designer/maison-atelier-interiors/");
  await expect(
    page.getByRole("heading", {
      name: "Maison Atelier Interiors",
      exact: true,
    }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Services", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "Interior architecture", exact: true }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Contact", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "Begin a conversation." }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Overview", exact: true }).click();
  await page.screenshot({
    path: "artifacts/designer-desktop.png",
    fullPage: true,
  });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/design/nordic-oak-kitchen/");
  await expect(
    page.getByRole("heading", { name: "Nordic Oak Kitchen", exact: true }),
  ).toBeVisible();
  await expect(page.locator(".mobile-enquiry")).toBeVisible();
  expect(
    await page.locator(".mobile-enquiry").evaluate((el) => {
      const r = el.getBoundingClientRect();
      return r.bottom <= innerHeight + 1 && r.top >= 0;
    }),
  ).toBe(true);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  await page.screenshot({
    path: "artifacts/design-mobile.png",
    fullPage: true,
  });
});
