import { test, expect } from "@playwright/test";

test("Verify Dashboard", async ({ page }) => {
    await page.goto("https://app.thetestingacademy.com/playwright/ttacart/inventory");
    await expect(page.locator('//article[@data-test="inventory-item"]')).toHaveCount(6);
})