// ================== FOR LOOP ==================

// Syntax:
// for (initialization; condition; increment/decrement)


// ================== 1. BASIC FOR LOOP ==================
for (let i = 1; i <= 5; i++) {
    console.log(i);
}
// Output: 1 2 3 4 5


// ================== 2. REVERSE LOOP ==================
for (let i = 5; i >= 1; i--) {
    console.log(i);
}
// Output: 5 4 3 2 1


// ================== 3. EVEN NUMBERS ==================
for (let i = 1; i <= 10; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}
// Output: 2 4 6 8 10


// ================== 4. SUM OF NUMBERS ==================
let sum = 0;

for (let i = 1; i <= 5; i++) {
    sum += i;
}
console.log(sum); // 15


// ================== 5. ARRAY ITERATION ==================
let arr = [10, 20, 30];

for (let i = 0; i < arr.length; i++) {
    console.log(arr[i]);
}


// ================== 6. NESTED FOR LOOP ==================
for (let i = 1; i <= 3; i++) {
    for (let j = 1; j <= 2; j++) {
        console.log("i:", i, "j:", j);
    }
}


// ================== 7. BREAK STATEMENT ==================
for (let i = 1; i <= 5; i++) {
    if (i === 3) break;
    console.log(i);
}
// Output: 1 2


// ================== 8. CONTINUE STATEMENT ==================
for (let i = 1; i <= 5; i++) {
    if (i === 3) continue;
    console.log(i);
}
// Output: 1 2 4 5


// ================== TRICKY INTERVIEW CASES ==================

// 1. Infinite loop (wrong condition)
// for (let i = 1; i <= 5; i--) {
//     console.log(i);
// }


// 2. var vs let in loop
for (var i = 0; i < 3; i++) {
    setTimeout(() => console.log("var:", i), 1000);
}
// Output: 3 3 3

for (let j = 0; j < 3; j++) {
    setTimeout(() => console.log("let:", j), 1000);
}
// Output: 0 1 2


// 3. Missing parts of loop
let k = 0;
for (; k < 3;) {
    console.log(k);
    k++;
}
// Output: 0 1 2


// ================== FINAL NOTES ==================

// for loop has 3 parts:
// initialization → start value
// condition → when to stop
// increment/decrement → step

// Use cases:
// - Iterating arrays
// - Repeating tasks
// - Counting operations

// Best Practice:
// Use let instead of var in loops