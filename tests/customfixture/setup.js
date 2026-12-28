import { chromium,expect } from "@playwright/test";
async function globalSetup () {
    const browser =await chromium.launch();
    const page = await browser.newPage();

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    await page.waitForLoadState('domcontentloaded');
    await page.getByPlaceholder("Username").fill("Admin");
    await page.getByPlaceholder("Password").fill("admin123");
    await page.getByRole("button",{name:"Login"}).click();
     await expect(page).toHaveURL(/dashboard\/index/);

    await page.context().storageState({path:'storageState.json'});
    await browser.close();
}
export default globalSetup;