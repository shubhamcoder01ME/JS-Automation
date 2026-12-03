let n=11;

if(n%2==0){
    console.log(n +"=even Number ")
}else{
    console.log(n +"=Odd Number ")
}
//////////////////////////////////////////////////////////////

//////////////////////////////////////////////////////////////
// take input from user

const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter a number: ", function(input) {

    let n = Number(input);

    if (n % 2 === 0) {
        console.log(n + " = Even Number");
    } else {
        console.log(n + " = Odd Number");
    }

    rl.close();
});