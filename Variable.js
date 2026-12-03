// ================== VAR ==================

// var is function-scoped (not block-scoped)
var a = 89;
console.log(a);

// We can access var variables outside the block
if (true) {
    var s = 29;
}
console.log(s); // accessible outside block

// var allows both redeclaration and reassignment
var c = 10;
console.log(c);

var c = 20; // redeclaration allowed
console.log(c);

c = 50; // reassignment allowed
console.log(c);


// Hoisting with var
console.log(v); // undefined (hoisted)
var v = 100;


// ================== LET ==================

// let is block-scoped
let dd = 5;
console.log(dd);

// let cannot be accessed outside the block
if (true) {
    let i = 40;
    console.log(i); // works here
}
// console.log(i); // Error: i is not defined

// let allows reassignment but NOT redeclaration
let aa = 45;
// let aa = 10; // Error: cannot redeclare
aa = 100; // reassignment allowed

console.log(aa);

// Hoisting with let (Temporal Dead Zone)
// console.log(b); // ReferenceError
let b = 20;


// ================== CONST ==================

// const is block-scoped
const x = 99;
console.log(x);

// const cannot be reassigned or redeclared
// const x = 100; // Error
// x = 200;       // Error

// const must be initialized
// const y; // Error

// Object and array behavior with const
const obj = { name: "Shubham" };
obj.name = "Kumar"; // allowed
console.log(obj);

// obj = {}; // Error (reassignment not allowed)

const arr = [1, 2, 3];
arr.push(4); // allowed
console.log(arr);

// arr = [5, 6]; // Error


// ================== INTERVIEW TRICKY QUESTIONS ==================

// 1. var hoisting
console.log(testVar); // undefined
var testVar = 10;


// 2. let hoisting (TDZ)
// console.log(testLet); // ReferenceError
let testLet = 20;


// 3. var in loop (closure issue)
for (var i = 0; i < 3; i++) {
    setTimeout(() => console.log("var loop:", i), 1000);
}
// Output: 3 3 3


// 4. let in loop (correct behavior)
for (let j = 0; j < 3; j++) {
    setTimeout(() => console.log("let loop:", j), 1000);
}
// Output: 0 1 2


// 5. Block scope difference
if (true) {
    var m = 10;
    let n = 20;
}
console.log(m); // 10
// console.log(n); // Error


// 6. Redeclaration
var r = 1;
var r = 2; // allowed

let t = 1;
// let t = 2; // Error


// 7. const object modification
const user = { age: 25 };
user.age = 30;
console.log(user); // allowed


// 8. var vs let in block
var p = 10;
{
    var p = 20;
}
console.log(p); // 20

let q = 10;
{
    let q = 20;
}
console.log(q); // 10


// ================== FINAL NOTES ==================

// var:
// - function-scoped
// - can redeclare and reassign
// - hoisted with undefined

// let:
// - block-scoped
// - cannot redeclare, can reassign
// - hoisted but in Temporal Dead Zone

// const:
// - block-scoped
// - cannot redeclare or reassign
// - must initialize at declaration
// - objects/arrays can be modified internally


// Best Practice:
// Use const by default
// Use let when value changes
// Avoid var