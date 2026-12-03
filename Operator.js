// ================== OPERATORS IN JAVASCRIPT ==================

// ================== 1. ARITHMETIC OPERATORS ==================
let a = 10;
let b = 5;

console.log(a + b); // 15 (Addition)
console.log(a - b); // 5  (Subtraction)
console.log(a * b); // 50 (Multiplication)
console.log(a / b); // 2  (Division)
console.log(a % b); // 0  (Modulus)
console.log(a ** b); // 100000 (Exponentiation)


// ================== 2. ASSIGNMENT OPERATORS ==================
let x = 10;

x += 5; // x = x + 5
console.log(x); // 15

x -= 5;
console.log(x); // 10

x *= 2;
console.log(x); // 20

x /= 2;
console.log(x); // 10


// ================== 3. COMPARISON OPERATORS ==================
let p = 10;
let q = "10";

console.log(p == q);  // true  (only value)
console.log(p === q); // false (value + type)

console.log(p != q);  // false
console.log(p !== q); // true

console.log(p > 5);   // true
console.log(p < 5);   // false


// ================== 4. LOGICAL OPERATORS ==================
let isLoggedIn = true;
let isAdmin = false;

console.log(isLoggedIn && isAdmin); // false (AND)
console.log(isLoggedIn || isAdmin); // true  (OR)
console.log(!isLoggedIn);           // false (NOT)


// ================== 5. INCREMENT / DECREMENT ==================
let i = 5;

console.log(i++); // 5 (post-increment)
console.log(i);   // 6

console.log(++i); // 7 (pre-increment)


// ================== 6. TYPE OPERATORS ==================
console.log(typeof "Hello"); // string
console.log(typeof 123);     // number


// ================== 7. TERNARY OPERATOR ==================
let age = 18;

let result = (age >= 18) ? "Adult" : "Minor";
console.log(result);


// ================== 8. NULLISH COALESCING (??) ==================
let value = null;

console.log(value ?? "Default"); // Default


// ================== 9. OPTIONAL CHAINING (?.) ==================
let user = {
    name: "Shubham"
};

console.log(user.address?.city); // undefined (no error)


// ================== TRICKY INTERVIEW QUESTIONS ==================

// 1. == vs ===
console.log(0 == false);  // true
console.log(0 === false); // false

// 2. null vs undefined
console.log(null == undefined);  // true
console.log(null === undefined); // false

// 3. String + Number
console.log("5" + 2); // "52"
console.log("5" - 2); // 3

// 4. Boolean conversion
console.log(true + 1); // 2
console.log(false + 1); // 1

// 5. NaN behavior
console.log(typeof NaN); // number
console.log(NaN == NaN); // false


// ================== FINAL NOTES ==================

// Arithmetic → +, -, *, /, %, **
// Assignment → =, +=, -=, *=, /=
// Comparison → ==, ===, !=, !==, >, <
// Logical → &&, ||, !
// Special → ternary (?), typeof, ??, ?.

// Best Practice:
// Always use === instead of ==