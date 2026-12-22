import {test,expect} from "@playwright/test";
import { readData } from "../../Utility/excelUtility";
import path from "path";
//import { readExcelRow } from '../../Utility/excelUtility'

const filePath ="E:/FrameWork_TP/TestData/Excel.xlsx";

test("Login Using Excel data",async({page})=>{
    const username = await readData(filePath, 1, 2, 1);
    const password = await readData(filePath, 1, 2, 2);
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    await page.getByRole("textbox",{name:"Username"}).fill(username);
    await page.waitForTimeout(3000);
    await page.getByRole("textbox",{name:"Password"}).fill(password);
    await page.waitForTimeout(3000);
    await page.getByRole("button",{name:"Login"}).click();
    await page.waitForTimeout(5000);






})
