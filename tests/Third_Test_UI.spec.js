const { test, expect} = require("@playwright/test");

test("third case", async ({browser})=>{
   const context = await browser.newContext();
   const page = await context.newPage();
   const documentLink = page.locator("[href*='documents-request']");
   await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
   await page.locator('#username').fill("rahulshettyacademy");
   await page.locator('#password').fill("learning");
   await page.locator('.radiotextsty').last().click();
   await page.locator('#okayBtn').click();
   expect (await page.locator('.radiotextsty').last().isChecked());
   await page.locator('select.form-control').selectOption('consult');
   await page.locator('#terms').click();
   await expect (documentLink).toHaveAttribute("class" , "blinkingText");
   await page.locator('#signInBtn').click();
   
   //expect (await page.locator('title').textContent('ProtoCommerce'));
});


test("child page", async ({browser})=>{
   const context = await browser.newContext();
   const page = await context.newPage();
   const documentLink = page.locator("[href*='documents-request']");
   await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
     const [newPage]=await Promise.all(
   [
      context.waitForEvent('page'),//listen for any new page pending,rejected,fulfilled
      documentLink.click()
   
   ])

   console.log ( await newPage.title() ) ;
   const str = await newPage.getByRole('link', { name: 'mentor@rahulshettyacademy.com' }).textContent();
   //console.log (str);
   const str2 = str.split('@')[1];
   console.log(str2);
   await page.locator('#username').fill(str2);
   });