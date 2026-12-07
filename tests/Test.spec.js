const { test, expect} = require("@playwright/test");

test("login page", async ({browser})=>{
   const context = await browser.newContext();
   const logInPage = await context.newPage(); 
   await logInPage.goto("https://rahulshettyacademy.com/loginpagePractise/");
   await logInPage.screenshot({path: 'screenshot.png'});

})