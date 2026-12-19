import test, { chromium } from "@playwright/test";

// test("Fixture ", async () => {
//   const browser = await chromium.launch({ headless: false });

//   const context1 = await browser.newContext();
//   const page1 = await context1.newPage();
//   const page2 = await context1.newPage();
//   await page1.goto("https://www.amazon.in/");
//   await page2.goto("https://www.flipkart.com/");


//   const context2 = await browser.newContext();
//   const page3 = await context2.newPage();
//   const page4 = await context2.newPage();
//   await page3.goto("https://www.instagram.com/accounts/login/?hl=en");
//   await page4.goto("https://www.facebook.com/");
// });

// ----------------------------------Fixture------------------

// test("Fixture ", async ({page}) => {

// //   const browser = await chromium.launch({ headless: false });
// //   const context = await browser.newContext();
// //   const page = await context.newPage();

//   await page.goto("https://www.amazon.in/");
//   await page.pause();
// });

// to run   -  npx playwright test Fixtures.spec.ts --project=chromium --headed

