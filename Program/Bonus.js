let salary = 50000;
let experience = 6;

if (experience >= 5) {
    let bonus = salary * 20 / 100;
    let finalSalary = salary + bonus;

    console.log("Bonus = " + bonus);
    console.log("Final Salary = " + finalSalary);
}


//user input 
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter your salary: ", function(input1) {

    let salary = Number(input1);

    rl.question("Enter your experience in years: ", function(input2) {

        let experience = Number(input2);

        if (experience >= 5) {
            let bonus = salary * 20 / 100;
            let finalSalary = salary + bonus;

            console.log("Bonus = " + bonus);
            console.log("Final Salary = " + finalSalary);
        }

        rl.close();
    });
});