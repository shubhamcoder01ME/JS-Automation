// ================== WHILE LOOP ==================

// Syntax:
// while (condition) {
//     code
// }


// ================== 1. BASIC WHILE LOOP ==================
let i = 1;

while (i <= 5) {
    console.log(i);
    i++;
}
// Output: 1 2 3 4 5


// ================== 2. REVERSE LOOP ==================
let j = 5;

while (j >= 1) {
    console.log(j);
    j--;
}
// Output: 5 4 3 2 1


// ================== 3. SUM OF NUMBERS ==================
let sum = 0;
let k = 1;

while (k <= 5) {
    sum += k;
    k++;
}
console.log(sum); // 15


// ================== 4. EVEN NUMBERS ==================
let n = 1;

while (n <= 10) {
    if (n % 2 === 0) {
        console.log(n);
    }
    n++;
}
// Output: 2 4 6 8 10


// ================== 5. ARRAY ITERATION ==================
let arr = [10, 20, 30];
let index = 0;

while (index < arr.length) {
    console.log(arr[index]);
    index++;
}


// ================== 6. BREAK ==================
let x = 1;

while (x <= 5) {
    if (x === 3) break;
    console.log(x);
    x++;
}
// Output: 1 2


// ================== 7. CONTINUE ==================
let y = 0;

while (y < 5) {
    y++;
    if (y === 3) continue;
    console.log(y);
}
// Output: 1 2 4 5


// ================== 8. INFINITE LOOP (CAUTION) ==================
// let z = 1;
// while (z <= 5) {
//     console.log(z);
// }
// (No increment → infinite loop)


// ================== 9. DO-WHILE LOOP ==================

// Runs at least once even if condition is false
let d = 6;

do {
    console.log(d);
    d++;
} while (d <= 5);
// Output: 6


// ================== FINAL NOTES ==================

// while loop:
// - Checks condition first
// - Runs only if condition is true

// do-while loop:
// - Executes at least once
// - Condition checked after execution

// Best Practice:
// Always update condition variable to avoid infinite loop