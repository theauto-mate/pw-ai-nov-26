import test, { chromium } from "@playwright/test";

test("Login",async()=>{
    
    const browser=await chromium.launch({headless:false});
    const context=await browser.newContext();
    const page=await context.newPage();

    await page.goto("https://retail.theauto-mate.com/auth/login");

    await page.getByRole("textbox",{name:"Email"}).fill("user@shop.com");
    await page.getByPlaceholder("••••••••").fill("12345678");
    // await page.getByRole("button",{name:"Login"}).click();

    await page.locator("button[type='submit']").click();

     await page.pause();
})