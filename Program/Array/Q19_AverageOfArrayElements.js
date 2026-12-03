let arr = [10, 20, 30, 40, 50];

let average = 0;
let count = 0;
let sum = 0;

for (let i = 0; i < arr.length; i++) {
    sum = sum + arr[i];
    count++;
}

average = sum / count;

console.log("Approach 1:", average);



/////////////////////////////////
let sum2 = 0;

for (let i = 0; i < arr.length; i++) {
    sum2 = sum2 + arr[i];
}

let average2 = sum2 / arr.length;

console.log("Approach 2:", average2);