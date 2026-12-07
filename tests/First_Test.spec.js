const {test, expect} = require ("@playwright/test");

test("first case", async ({page})=>
{
const userName = page.locator('#username');
await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
console.log(await page.title());
await page.locator('#username').fill("rahulshettyacadem");
await page.locator("[type ='password']").fill("Learning@830$3mK2");
await page.locator('#signInBtn').click();

const errorMsg = page.locator("div.alert-danger");
await expect(errorMsg).toContainText("Incorrect");

console.log(await page.locator("[style*='block']").textContent());
await expect (page.locator("[style*='block']")).toContainText("Incorrect");

await (userName).fill("");
await (userName).fill("rahulshettyacademy");
await page.locator('#signInBtn').click();
console.log( await page.locator('h4.card-title a').first().textContent());
console.log( await page.locator('h4.card-title a').nth(2).textContent());
console.log( await page.locator('h4.card-title a').allTextContents());
});