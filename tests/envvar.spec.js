import{test,expect} from '@playwright/test'

test.only("Login with Env Credentials",async({page})=>{
    
    await page.goto(process.env.TEST_BASEURL);
    await page.getByPlaceholder("Username").fill(process.env.TEST_USERNAME);
    await page.getByPlaceholder("Password").fill(process.env.TEST_PASSWORD);
    await page.locator("#login-button").click();
    await page.waitForTimeout(5000);
    // Check whether login error is displayed
    const error = page.locator('[data-test="error"]');

    if (await error.isVisible()) {
        console.log("Login Error:", await error.textContent());
    }

    // Verify successful login
    await expect(page).toHaveURL(
        "https://app.thetestingacademy.com/playwright/ttacart/inventory"
    );

})