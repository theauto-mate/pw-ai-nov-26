
import { test, expect } from "@playwright/test";

test("Assertion", async ({ page }) => {
  await page.goto("https://insurance.theauto-mate.com/");

//   await expect(page, "Page title insurance not displayed").toHaveTitle("Sign In | AegisGuard Insurance");
//   await expect(page, "Page title insurance not displayed").toHaveTitle(/insurance/);  //case sensitive
    //  await expect(page, "Page title insurance not displayed").toHaveTitle(/insurance/i); 

    //Hard Assertion  - upon failure it will stop executing the remaining line
    // await expect(page, "Page title insurance not displayed").toHaveTitle(/insurance/);

    //soft Assertion  - upon failure it will not stop execution
    await expect.soft(page, "Page title insurance not displayed").toHaveTitle(/insurance/);

  const welcome = page.getByText("Welcome back");
  await expect(welcome, "Welcome back text is not visible").toBeVisible();

//   const emailbox = page.getByPlaceholder("you@example.com or POL-2026-849201");
  const emailbox = page.getByPlaceholder(/you@example.com/);    //contains
  await expect(emailbox, "Email box is not editable").toBeEditable();

  const signBtn = page.getByRole("button", { name: "Sign in to portal" });
  await expect(signBtn, "Sign in to portal button is not enabled").toBeEnabled();
});