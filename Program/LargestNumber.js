let a = 45;
let b = 30;

if (a > b) {
    console.log(a + " is largest number");
} else {
    console.log(b + " is largest number");
}


//input user 
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter first number: ", function(input1) {

    let a = Number(input1);

    rl.question("Enter second number: ", function(input2) {

        let b = Number(input2);

        if (a > b) {
            console.log(a + " is largest number");
        } else {
            console.log(b + " is largest number");
        }

        rl.close();
    });
});