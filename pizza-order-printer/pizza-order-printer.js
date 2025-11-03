/* -------------------------
🍕 Pizza Order Printer 
----------------------------
Make a Node.js app that prints pizza orders to the console.

Check the README.md file for instructions.
------------------------- */

import fs from "fs/promises";

async function pizzaOverview() {
    
    const data = await fs.readFile("./data.json","utf8")

    const parsedData = JSON.parse(data);
    const pizzaOrders = process.argv[2];
    const index = Number(process.argv[3]);
    const pizzaOrderOutPut = parsedData[index];
    if(pizzaOrders === 'getAllOrders') {
        console.log(`These are the orders available!`);
        for (let orders of parsedData) {
            console.log(`${orders}!`);
        }
    }else if (pizzaOrders === 'getOneOrder' && index < parsedData.length) {
        console.log(`Your order of, ${pizzaOrderOutPut}is in our system!`);
    } else {
        console.log('Order not found. Please enter a valid order number.');
    }
   
}
pizzaOverview();