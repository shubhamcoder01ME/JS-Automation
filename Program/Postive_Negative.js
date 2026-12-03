let n = 10;

if (n > 0) {
    console.log(n + " is positive number");
} else if (n < 0) {
    console.log(n + " is negative number");
} else {
    console.log(n + " is zero number");
}

/*

user input code 
*/
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter a number: ", function(input) {

    let n = Number(input);

    if (n > 0) {
        console.log(n + " is positive number");
    } else if (n < 0) {
        console.log(n + " is negative number");
    } else {
        console.log(n + " is zero number");
    }

    rl.close();
});