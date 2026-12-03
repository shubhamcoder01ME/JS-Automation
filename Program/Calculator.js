let a = 20;
let b = 10;
let operator = "*";

switch (operator) {

    case "+":
        console.log(a + b);
        break;

    case "-":
        console.log(a - b);
        break;

    case "*":
        console.log(a * b);
        break;

    case "/":
        console.log(a / b);
        break;

    default:
        console.log("Invalid operator");
}



//user input 
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter first number: ", function(input1) {

    let a = Number(input1);

    rl.question("Enter second number: ", function(input2) {

        let b = Number(input2);

        rl.question("Enter operator (+, -, *, /): ", function(operator) {

            switch (operator) {

                case "+":
                    console.log(a + b);
                    break;

                case "-":
                    console.log(a - b);
                    break;

                case "*":
                    console.log(a * b);
                    break;

                case "/":
                    console.log(a / b);
                    break;

                default:
                    console.log("Invalid operator");
            }

            rl.close();
        });
    });
});