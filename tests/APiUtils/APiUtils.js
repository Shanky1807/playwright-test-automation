class APiUtils {

    constructor (apiContext, loginPayLoad){
        this.apiContext =apiContext;
        this.loginPayLoad =loginPayLoad;
    }

    async getToken (orderPayload){

         const loginResponse = await this.apiContext.post(
                "https://rahulshettyacademy.com/api/ecom/auth/login",
                { data: this.loginPayLoad }
            );

            const loginResponseJson = await loginResponse.json();  
           this.token = loginResponseJson.token;                       
            return this.token;
        
    }

    async CreateOrder (orderPayload){
            let response = {};
            response.token = await this.token;
        
             const orderResponse = await this.apiContext.post('https://rahulshettyacademy.com/api/ecom/order/create-order',
               { 
                data : orderPayload,
                headers :{
                    'Authorization' : response.token,
                    'content-type': 'application/json'
                    }
            }
        
             )
        
             const orderResponseJson = await orderResponse.json();
             console.log(orderResponseJson);
             const orderId = orderResponseJson.orders[0];

             response.orderId = orderId;
              return response;
        
       
    }

}
module.exports ={APiUtils};
