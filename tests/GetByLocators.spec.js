const {test, expect} = require ("@playwright/test");
const { getTestCredentials } = require("./testCredentials");

test('GetByLocators', async ({page}) =>{
    const { userEmail, userPassword } = getTestCredentials(test);
    const product = "ZARA COAT 3";
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.locator('#userEmail').fill(userEmail);
    await page.getByPlaceholder('enter your passsword').fill(userPassword);
    await page.getByRole('button').click();
    await page.waitForLoadState("networkidle");
    

    // const productCart = page.locator(".card-body b").filter ({hasText : product});
    // await productCart.getByRole('button', { name: ' Add To Cart' }).click();
  

    const productCard = page.locator('.card-body').filter({ hasText: product });
    await productCard.getByRole('button', { name: /add to cart/i }).click();
    await page.getByText('Cart', { exact: true }).click();

    await page.locator('button').filter({ hasText: 'Buy Now' }).click();
    await page.getByPlaceholder("Select Country").pressSequentially('India');
    const dropdown = page.locator(".ta-item");
    await dropdown.last().click();
    await page.locator("input[value='4542 9931 9292 2293']").fill("123412341234");
    
})

