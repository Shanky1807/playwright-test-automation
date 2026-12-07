const { test, expect } = require("@playwright/test");
const { getTestCredentials } = require("./testCredentials");

test("EndtoEnd", async ({page}) =>{

    const { userEmail, userPassword } = getTestCredentials(test);
    const product = "ZARA COAT 3";
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.locator('#userEmail').fill(userEmail);
    await page.locator('#userPassword').fill(userPassword);
    await page.locator('#login').click();
    await page.waitForLoadState("networkidle");
    await page.locator('.card-body b').first().waitFor();
    

    const products = page.locator('.card-body b');
    console.log(await products.allInnerTexts());
    const count = await products.count();
    console.log(count);

   for (let i=0; i<count; i++){
    const text = await products.nth(i).innerText();
    if (text===product){
        await page.locator('text= Add To Cart').nth(i).click();
        console.log("clicked");
        break;
    }
   }
   await page.locator("[routerlink*='/dashboard/cart']").click();
   await page.locator("div li").first().waitFor();
   const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
   expect (bool).toBeTruthy();
   await page.locator(".btn-primary").last().click();
   await page.waitForLoadState("networkidle");
   const email= page.locator("div label");
    expect (email.innerText()===userEmail);
   await page.getByPlaceholder("Select Country").pressSequentially("India",{ delay: 150 });
   const dropdown = page.locator(".ta-item");
   await dropdown.last().waitFor();

   const numberOfOptions = await dropdown.count();
   console.log(numberOfOptions);

   for (let j=0; j<numberOfOptions; j++){
    const dropdownValue =await dropdown.nth(j).innerText();
    if (dropdownValue===" India"){
       await dropdown.nth(j).click();
       console.log("India");
       break;
    }
   }
    
    await page.locator('.field:has-text("CVV Code") input').fill('123');
    await page.locator('.field:has-text("Name on Card") input').fill('Shankar');
    await page.locator('[name="coupon"]').fill("rahulshettyacademy")
    await page.getByRole('button', { name: 'Apply Coupon' }).click();
    await page.locator('.btnn.action__submit').click();
    const confirmation=await page.locator('.hero-primary').textContent();
    console.log(await confirmation);
    const orderId = await page.locator('label.ng-star-inserted').textContent();
    console.log(orderId.replace(/\|/g, '').trim());
    await page.locator('button').filter({ hasText: 'ORDERS' }).click();
    const orderNum = await page.locator('tbody tr:first-child th[scope="row"]').textContent();
    console.log(orderNum);
    expect(orderId===orderNum); 
}

);
   