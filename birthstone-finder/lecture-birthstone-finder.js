/* -------------------------
💎 Birthstone Finder
----------------------------
We will refactor the Birthstone Finder app to read birthstone data from a separate JSON file.
------------------------- */

// '/promises' makes these methods async

//old way, CommonJS
// const fs = require("fs/promises");

//new way, ES Modules
import fs from "fs/promises";

// console.log(fs);

//Read birthstone data from the data.json file, and get the birthstone for the user-inputted month
async function getBirthstone() {
    //The readFile method is part of the fs object.
     //It takes in 2 parameters:
         //1. The file we want to read from
         //2. The way the file is encoded
    
    const data = await fs.readFile("./data.json","utf8")

    //We need to parse the JSON data into Javascript
const parsedData = JSON.parse(data);

const month = process.argv[2]

parsedData[month]
    ? console.log(`The birthstone for ${month} is ${parsedData[month]}`)
    : console.log("Invalid month. Please enter a valid month name.");
}

//Call th function
getBirthstone();











