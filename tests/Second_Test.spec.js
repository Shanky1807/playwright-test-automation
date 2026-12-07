const {test, expect} = require ("@playwright/test");
const { getTestCredentials } = require("./testCredentials");

test("second case", async ({page})=>
{
const { userEmail, userPassword } = getTestCredentials(test);
await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
console.log( await page.title());
await page.locator('#userEmail').fill(userEmail);
await page.locator('#userPassword').fill(userPassword);
await page.locator('#login').click();
//console.log(await page.locator('.card-body b').first().textContent());
await page.waitForLoadState('networkidle');
console.log(await page.locator('.card-body b').allTextContents());

});