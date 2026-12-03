//while loop

const a=true;

while (!true) {
        console.log("Hii")
}


let i=0;

while (i<10) {
        console.log(i)   
        i++;
}

while (i<10) {
        i++;
        console.log(i)   
        
}

//do while loop first it will print the statement then it will check the condition
do {
       console.log(a)
} while (!true);



//for loop(whwn we no the consition or ittratuion then we should go with for loop)

let b=10
console.log("for-loop")

for(let i=0;i<=b;i++){

        console.log(i)
}

console.log("abc")
for(let i=0;i<=b;i++){
        if (i%2==0&&i%5==0) {

             console.log(i +(" is multiple of 2 and 5"))   
        }
       }

