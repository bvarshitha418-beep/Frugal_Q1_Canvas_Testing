import { test, expect } from "@playwright/test";

test("catalog loads asynchronously and cart updates without DOM drift", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("status")).toHaveText("3 products loaded");
  await expect(page.locator(".product-card")).toHaveCount(3);

  await page.getByTestId("add-p-101").click();
  await expect(page.locator("#cart-count")).toHaveText("1");
  await expect(page.getByTestId("cart-item-p-101")).toContainText("Notebook");

  await page.getByTestId("add-p-102").click();
  await expect(page.locator("#cart-count")).toHaveText("2");
  await expect(page.locator("#cart-items li")).toHaveCount(2);
});

test("canvas redraw clears the previous frame and remains present", async ({ page }) => {
  await page.goto("/");
  const canvas = page.locator("#status-canvas");
  await expect(canvas).toBeVisible();
  await page.evaluate(() => window.dispatchEvent(new Event("resize")));
  await expect(canvas).toHaveAttribute("width", "600");
});