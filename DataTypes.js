// ================== DATA TYPES IN JAVASCRIPT ==================

// JavaScript has 2 types:
// 1. Primitive Data Types
// 2. Non-Primitive (Reference) Data Types


// ================== PRIMITIVE DATA TYPES ==================

// 1. Number
let num = 10;
console.log(typeof num); // number

// 2. String
let str = "Hello";
console.log(typeof str); // string

// 3. Boolean
let isTrue = true;
console.log(typeof isTrue); // boolean

// 4. Undefined
let x;
console.log(typeof x); // undefined

// 5. Null (special case)
let y = null;
console.log(typeof y); // object (this is a known JS bug)

// 6. BigInt (for large numbers)
let bigNum = 123456789012345678901234567890n;
console.log(typeof bigNum); // bigint

// 7. Symbol (unique values)
let sym = Symbol("id");
console.log(typeof sym); // symbol


// ================== NON-PRIMITIVE DATA TYPES ==================

// 1. Object
let obj = { name: "Shubham", age: 25 };
console.log(typeof obj); // object

// 2. Array (type is also object)
let arr = [1, 2, 3];
console.log(typeof arr); // object

// To check array properly
console.log(Array.isArray(arr)); // true

// 3. Function (special type of object)
function greet() {
    console.log("Hello");
}
console.log(typeof greet); // function


// ================== IMPORTANT INTERVIEW TRICK ==================

// null vs undefined
let a;
let b = null;

console.log(a); // undefined
console.log(b); // null

// typeof difference
console.log(typeof a); // undefined
console.log(typeof b); // object (bug)


// ================== FINAL NOTES ==================

// Primitive:
// number, string, boolean, undefined, null, bigint, symbol

// Non-Primitive:
// object, array, function

// Key Difference:
// Primitive → stored by value
// Non-Primitive → stored by reference