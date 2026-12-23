import{test} from "@playwright/test";

test.beforeAll("BeforeAll",async({})=>{
    //await browser.newContext();
    console.log("Before All"); //Data Base Connection.
})
test.beforeEach("BeforeEach",async({page})=>{
        await page.goto("https://demoapps.qspiders.com/ui?scenario=1");//Login.
        await page.getByPlaceholder("Enter your name").fill("Test User");
        await page.getByPlaceholder("Enter Your Email").fill("test.user@example.com");
        await page.getByRole("button",{name:"Register"}).click();
        console.log("BeforeEach")
})
test("Verify Registration", async ({ page }) => {
    console.log("Executing Test Case");

    // Add assertions here
});

test.afterEach("After Each",async({})=>{
        console.log("Log-Out")
})
test.afterAll("After All",async({})=>{
    console.log("Terminate Db Connection");

})