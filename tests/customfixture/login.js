import{test as basetest} from "@playwright/test";
//? basetest refers to Playwright's original test function.
//? .extend() allows us to create custom fixtures.
//? export const test makes the extended test available in other files.
export const test=basetest.extend({
    loginfixture:async({page}, use)=>{
        console.log('setup');
        //! use
       //?use is a callback function provided by Playwright that makes the fixture value available to the test.It also separates setup from teardown.

        await page.goto("https://demoapps.qspiders.com/ui?scenario=1");
        await page.getByPlaceholder("Enter your name").fill("Test User");
        await page.getByPlaceholder("Enter Your Email").fill("test.user@example.com");
        await page.getByRole("button",{name:"Register"}).click();
        console.log('fixture');
        await use()
        console.log('teardown');







    }







})