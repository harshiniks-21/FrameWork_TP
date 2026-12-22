import{test as basetest} from "@playwright/test";
export const test=basetest.extend({
    loginfixture:async({page}, use)=>{
        console.log('setup');

        await page.goto("https://demoapps.qspiders.com/ui?scenario=1");
        await page.getByPlaceholder("Enter your name").fill("Test User");
        await page.getByPlaceholder("Enter Your Email").fill("test.user@example.com");
        await page.getByRole("button",{name:"Register"}).click();
        console.log('fixture');
        await use()
        console.log('teardown');







    }







})