

// 1. Launch https://demoqa.com/text-box
// 2. Fill the fields and click on submit

// import test, { chromium } from "@playwright/test";

// test("demoqa",async()=>{

//     const browser = await chromium.launch({headless:false});
//     const context= await browser.newContext();
//     const page= await context.newPage();
//     await page.goto("https://demoqa.com/text-box");
//     await page.getByRole("textbox",{name:"Full Name"}).fill("automate");
//     await page.getByRole("textbox",{name:"name@example.com"}).fill("automate@gmail.com");
//     await page.getByRole("textbox",{name:"Current Address"}).fill("chennai");
//     await page.locator("textarea[id='permanentAddress']").fill("chennai");
//     await page.getByRole("button",{name:"Submit"}).click();
//     await page.pause();
    
// })

// -----------------------------------------------------------------------

// Assignment: 2
// 1.Navigate to https://www.saucedemo.com/
// 2.Enter the username: standard_user.
// 3.Locate the Password  and enter: secret_sauce.
// 4.Locate the Login button .


import test, { chromium } from "@playwright/test";

test("sauce-demo",async()=>{
    const browser = await chromium.launch({headless:false});
    const context= await browser.newContext();
    const page= await context.newPage();
    await page.goto("https://www.saucedemo.com/");
    // await page.getByRole("textbox",{name:"Username"}).fill("standard_user");
    await page.getByTestId("username").fill("standard_user");
    await page.getByRole("textbox",{name:"Password"}).fill("secret_sauce");
    await page.getByRole("button",{name:"Login"}).click();
    await page.pause();

})