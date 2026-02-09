// what is an API?
// -APPLICATION PROGRAM INTERFACE
// -APIs are everywhere
// -contract provided by one piece of software to another
// -structured request and response

// what is REST?
// - REPRESENTATIONAL STATE TRANSFER 
// -architectural style for designing networked applications
// -relies on a stateless, client-server protocol, almost always HTTP 
// -treats server objects as resources that can be created or destroyed 
// - can be used by virtually any programming languages 

///***********file handling */

const fs = require("fs");

//sync
// fs.writeFileSync('./test.txt', "HEY There");

//async
// fs.writeFile("./test.txt", "Hello World Async", (err) => {});

// const result = fs.readFileSync("./contacts.txt", "utf-8");
// console.log(result);

// fs.readFile("./contacts.txt", "utf-8" , (err, result) => {
//     if(err){
//         console.log("Error" , err);
//     } else{
//         console.log(result);
//     }
// })

fs.appendFileSync("./test.txt", new Date().getDate().toLocaleString());