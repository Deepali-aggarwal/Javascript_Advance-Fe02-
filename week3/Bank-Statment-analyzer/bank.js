const fs = require("fs");

// Read the CSV file and manually parse it into a structured array of objects.

const data = fs.readFileSync("./fe02_bank.csv", "utf-8");
// console.log(data);
// console.log(typeof(data));

const line = data.trim().split('\n');
// console.log(line);

const headers = line[0].split(",");
// console.log(headers);

// Each row becomes a JavaScript object with column names as keys

const arr = [];

for(let i=1 ; i< line.length ; i++){
    const curr_Row = line[i].split(",");
    const obj = {};
    headers.forEach((header, index) => {
        obj[header] = curr_Row[index]; 
    })
    arr.push(obj);
}
// console.log(arr);

// Sort all transactions in ascending order by Date.

const date = arr.sort(function(a,b){
    return new Date(a.Date) - new Date(b.Date);
})

// console.log(date);

// const totalCredits = arr.reduce(function(acc, curr){
//     if(curr.Type == "Credit"){
//         acc += Number(curr.Amount);
//     }
//     return acc;
// },0)
// console.log("Total Credits:" , totalCredits);

// const totalDebits = arr.reduce(function(acc, curr){
//     if(curr.Type == "Debit"){
//         acc += Number(curr.Amount);
//     }
//     return acc;
// },0)
// console.log(" Total Debit: ", totalDebits);

// const largestTransaction = arr.reduce(function(max, curr) {
//     if(curr.Amount > max.Amount){
//         max = curr;
//     }
//     return max;
// })
// console.log(largestTransaction);

// const salaryTransactions = arr.filter(function(transaction){
//     return transaction.Remarks.includes("Salary");
// })
// console.log(salaryTransactions);


const summary = {};

for (const txs of arr) {
  const name = txs.AccountHolder;
   const amount = Number(txs.Amount);

  if (!summary[name]) {
    summary[name] = {
      AccountHolder: name,
      TotalCredit: 0,
      TotalDebit: 0,
      LargestTransaction: 0,
      SalaryTransactions: [],
    };
  }

  // total credit
  if (txs.Type === "Credit") {
    summary[name].TotalCredit += amount;
  }
  // total debit
  if (txs.Type === "Debit") {
    summary[name].TotalDebit += amount;
  }
  // largest transaction
  if (amount > summary[name].LargestTransaction) {
    summary[name].LargestTransaction = amount;
  }
  // salary transactions
  if (txs.Remarks.includes("Salary")) {
    summary[name].SalaryTransactions.push(txs.TransactionID);
  }
}  

const summaryArray = Object.values(summary);
const headerss = [
  "AccountHolder",
  "TotalCredit",
  "TotalDebit",
  "LargestTransaction",
  "SalaryTransactions",
];

let csv = headerss.join(",") + "\n";


summaryArray.forEach((user) => {
  const row = [
    user.AccountHolder,
    user.TotalCredit,
    user.TotalDebit,
    user.LargestTransaction,
    `"${user.SalaryTransactions.join(";")}"`,
  ];
  csv += row.join(",") + "\n";
});
fs.writeFileSync("bank_summary.csv", csv, "utf-8");

