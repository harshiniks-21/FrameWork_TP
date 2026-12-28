import{test,expect,chromium} from "@playwright/test"
async function globalSetup () {
    const browser =await chromium.launch();
    const page = await browser.newPage();
     await page.goto("https://app.thetestingacademy.com/playwright/ttacart/");
    await page.waitForLoadState('domcontentloaded');
     await page.getByPlaceholder("Username").fill("standard_user");
    await page.getByPlaceholder("Password").fill("tta_secret");
    await page.getByRole("button",{name:"Login"}).click();
    await expect(page).toHaveURL(/ttacart\/inventory/);
    await page.context().storageState({
        path:'TTAstorage.json'
     })
    await browser.close();
}
export default globalSetup;