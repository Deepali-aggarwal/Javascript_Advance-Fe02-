const fs = require("fs");

const data = JSON.parse(fs.readFileSync("./employees.json", "utf-8"));
console.log(data);

// Sort all employees based on their salary, from highest to lowest.
const salary = data.sort(function(a,b){
    return b.salary - a.salary;
})
console.log("salary list of employees: ", salary);

// Ignore employees who have fewer than 3 years of experience, as they are still in training.

const experience = data.filter(function(c){
    return c.experience > 3;
})
// console.log("Has max experience than 3 years: ", experience);

// For the remaining employees, create a summary list

const summarylist = [];

experience.forEach((e) => {
    summarylist.push({
        Name: e.name,
        Departments: e.department,
        Bonus: e.salary *  0.1 * e.experience
    })
});

console.log(summarylist);

// Compute the total salary expenditure for all experienced employees combined.


const totalSalary = summarylist.reduce(function(acc, curr) {
    acc += curr.Bonus;
    return acc;
} , 0)

console.log(totalSalary);


