// Assertion   -  verification    - expect

// import {test,  expect } from "@playwright/test";

// test("Assertion",async({page})=>{

//    await page.goto("https://apps.theauto-mate.com/retail/auth/login");
//    const welcome=page.getByText("Welcome Back");

// //  const welcome=page.getByText("Welcome Back").textContent();

//    //locator  - assertion
//    //page     - assertion
//    //generic  - assertion

//    //locator  - assertion
// //    await expect(welcome,"welcome back should be visible").not.toBeVisible({timeout:10000});

// //   page - assertion
// await expect(page).not.toHaveURL("https://apps.theauto-mate.com/retail/auth/login");
// await expect(page).toHaveTitle("ShopSuite - E-Commerce Platform");

// // poll
//     // await expect.poll(()=>page.url(),{timeout:10000,intervals:[1000,2000,3000]}).toContain("amazon");

// //toPass
//     await expect(async()=>{
//     await expect(page).not.toHaveURL("https://apps.theauto-mate.com/retail/auth/login");
//     await expect(page).toHaveTitle("ShopSuite - E-Commerce Platform");
//     }).toPass({
//         timeout:4000,    //less than generic
//         intervals:[1000,2000,3000]
//     })

//     // generic - assertion
//     // expect(5).not.toBe(5);
//     // await expect(welcome).toEqual("Welcome Back")
// })

// ------------------------------------------------------------------------

// import { test, expect } from "@playwright/test";
// test("Assertion", async ({ page }) => {
//   await page.goto("https://insurance.theauto-mate.com/");
//   await expect(page, "Page title insurance not displayed").toHaveTitle(/Insurance/);

//   const welcome = page.getByText("Welcome back");
//   await expect(welcome, "Welcome back text is not visible").toBeVisible();

// //   const emailbox = page.getByPlaceholder("you@example.com or POL-2026-849201");
//   const emailbox = page.getByPlaceholder(/you@example.com/);    //contains
//   await expect(emailbox, "Email box is not editable").toBeEditable();

//   const signBtn = page.getByRole("button", { name: "Sign in to portal" });
//   await expect(signBtn, "Sign in to portal button is not enabled").toBeEnabled();
// });
