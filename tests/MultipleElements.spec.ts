// import test from "@playwright/test";


// test("Multiple elements",async({page})=>{

// //     await page.goto("https://apps.theauto-mate.com/retail/auth/login");
// //     await page.getByRole("textbox",{name:"Email"}).fill("user@shop.com");
// //     await page.getByRole("textbox",{name:"Password"}).fill("12345678");
// //     await page.locator("button[type='submit']").click();

//     // 1 st approach  - wait for entire page load

//     // await page.waitForLoadState("load");  //x    -  []
//     // await  page.waitForLoadState("domcontentloaded");  //x     -  []
//     // await page.waitForLoadState("networkidle");  // its work but discourage  [8 -title]

//     // const allTitle=await page.locator("h3[id^='product-title']").allTextContents();
// /**
//  * first()
//  * last()
//  * nth()
//  */
// // const allTitle=await page.locator("h3[id^='product-title']").waitFor({state:"visible"});  //strict mode violation
// await page.locator("h3[id^='product-title']").last().waitFor({state:"visible"});
// const allTitle=await page.locator("h3[id^='product-title']").allTextContents();
// console.log(allTitle);   //[]  -  empty array - []

// // const productTitle=await page.locator("h3[id^='product-title']").nth(2).textContent();
// // console.log(productTitle);

// })

// ---------------------config--------------------------------------------
import test, { expect } from "@playwright/test"

test("Config",async({page})=>{

    await page.goto("https://apps.theauto-mate.com/retail/auth/login");

    const welcome=page.getByText("Welcome Back");
    await expect(welcome).toBeVisible();

    await page.getByRole("textbox",{name:"Email"}).fill("user@shop.com");
    await page.getByRole("textbox",{name:"Password"}).fill("12345678");
    await page.locator("button[type='submit']").click();
    await page.pause();
})


// ---------------------------------------------------------------------------

// const cart=page.getByRole("button",{name:"add to cart"});
// const cartCount=cart.count();   //[]

// for(let i=0 ; i<cartCount;i++){
//    await  cart.nth(i).click();
// }



