import { test, expect } from "@playwright/test";

test("homepage shows search, featured tours, AI custom trip CTA", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText(/Where will Central Asia/i)).toBeVisible();
  await expect(page.getByText(/Samarkand/i)).toBeVisible();
  await expect(page.getByText(/Don't see your perfect trip/i)).toBeVisible();
});
