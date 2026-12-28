import { test, expect } from "@playwright/test";

test("Verify Dashboard", async ({ page }) => {
    // await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index");
    // await expect(page).toHaveURL("https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index");
    await page.waitForTimeout(2000);
    await page.locator('//span[@class="oxd-text oxd-text--span oxd-main-menu-item--name"]').nth(2).click();
    await page.waitForTimeout(4000);
})