const { test, expect, request } = require('@playwright/test');
const { APiUtils } = require('./APiUtils/APiUtils');
const { getTestCredentials } = require('./testCredentials');
let response;

const orderPayload = {orders: [{country: "Cuba", productOrderedId: "6960ea76c941646b7a8b3dd5"}]}

// let token;
// let orderId;

test.beforeAll(async () => {

    const apiContext = await request.newContext();
    const loginPayLoad = getTestCredentials(test);
    const apiUtils = new APiUtils(apiContext, loginPayLoad);
    await apiUtils.getToken(); 
    response = await apiUtils.CreateOrder(orderPayload);
 
});


test("WebAPIPart1", async ({ page }) => {

    await page.addInitScript((value) => {
        window.localStorage.setItem('token', value);
    }, response.token);

    await page.goto("https://rahulshettyacademy.com/client");
     await page.locator("button[routerlink='/dashboard/myorders']").click();

    const orderNum = await page.locator("tbody tr:first-child th").textContent();
    console.log(orderNum);

    expect(response.orderId).toContain(orderNum);

});
   