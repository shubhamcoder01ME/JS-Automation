let age = 20;

if (age >= 18) {
    console.log("You are eligible");
} else {
    console.log("You are not eligible");
}


//input from user 
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter your age: ", function(input) {

    let age = Number(input);

    if (age >= 18) {
        console.log("You are eligible");
    } else {
        console.log("You are not eligible");
    }

    rl.close();
});