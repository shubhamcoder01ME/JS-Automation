let a = 10;
let b = 50;
let c = 30;

if (a > b && a > c) {
    console.log(a + " is greater");
} else if (b > a && b > c) {
    console.log(b + " is greater");
} else {
    console.log(c + " is greater");
}

//input from user 
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter first number: ", function(input1) {

    let a = Number(input1);

    rl.question("Enter second number: ", function(input2) {

        let b = Number(input2);

        rl.question("Enter third number: ", function(input3) {

            let c = Number(input3);

            if (a > b && a > c) {
                console.log(a + " is greater");
            } else if (b > a && b > c) {
                console.log(b + " is greater");
            } else {
                console.log(c + " is greater");
            }

            rl.close();
        });
    });
});