import test, { chromium } from "@playwright/test";

test("Create Account",async()=>{
    const browser= await chromium.launch({headless:false});
    const context=await browser.newContext();
    const page=await context.newPage();
    await page.goto("https://retail.theauto-mate.com/auth/register");

    await page.getByRole("textbox",{name:"Full Name"}).fill("automate");
    await page.getByRole("textbox",{name:"Email"}).fill("automate@gmail.com");
    await page.getByRole("textbox",{name:"Phone Number"}).fill("9876543210");

    await page.getByRole("textbox",{name:"Password",exact:true}).fill("12345678");
    await page.getByRole("textbox",{name:"Confirm Password"}).fill("12345678");

    await page.locator("button[type='submit']").click();
    await page.pause();

})