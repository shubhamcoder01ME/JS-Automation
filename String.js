// ================== STRING IN JAVASCRIPT ==================

// String = sequence of characters

// ================== 1. DECLARATION ==================
let str1 = "Hello";
let str2 = 'World';
let str3 = `Hello World`; // template literal

console.log(str1, str2, str3);


// ================== 2. STRING LENGTH ==================
let name = "Shubham";
console.log(name.length); // 7


// ================== 3. ACCESS CHARACTERS ==================
let text = "JavaScript";

console.log(text[0]); // J
console.log(text.charAt(1)); // a


// ================== 4. STRING METHODS ==================
let msg = "Hello World";

// toUpperCase / toLowerCase
console.log(msg.toUpperCase()); // HELLO WORLD
console.log(msg.toLowerCase()); // hello world

// indexOf
console.log(msg.indexOf("World")); // 6

// includes
console.log(msg.includes("Hello")); // true

// slice
console.log(msg.slice(0, 5)); // Hello

// substring
console.log(msg.substring(0, 5)); // Hello

// replace
console.log(msg.replace("World", "JS")); // Hello JS

// trim
let space = "   hi   ";
console.log(space.trim()); // "hi"


// ================== 5. TEMPLATE LITERALS ==================
let user = "Shubham";
let age = 25;

console.log(`My name is ${user} and age is ${age}`);


// ================== 6. STRING CONCAT ==================
let a = "Hello";
let b = "World";

console.log(a + " " + b); // Hello World
console.log(a.concat(" ", b)); // Hello World


// ================== 7. SPLIT AND JOIN ==================
let data = "a,b,c";

let arr = data.split(",");
console.log(arr); // ["a","b","c"]

console.log(arr.join("-")); // a-b-c


// ================== TRICKY INTERVIEW QUESTIONS ==================

// 1. String is immutable
let str = "Hello";
str[0] = "Y";
console.log(str); // Hello (no change)


// 2. == vs ===
console.log("5" == 5);  // true
console.log("5" === 5); // false


// 3. + operator
console.log("5" + 2); // "52"
console.log("5" - 2); // 3


// 4. Empty string
if ("") {
    console.log("True");
} else {
    console.log("Empty string is falsy");
}


// ================== FINAL NOTES ==================

// String:
// - Immutable (cannot change original value)
// - Can use methods to create new string

// Important methods:
// length, toUpperCase, toLowerCase, indexOf,
// includes, slice, substring, replace, trim

// Best Practice:
// Use template literals (`) instead of +


// ================== STRING METHODS COMPLETE ==================

let str = "  Hello JavaScript World  ";


// ================== BASIC METHODS ==================
console.log(str.length);              // length
console.log(str.trim());              // remove spaces
console.log(str.trimStart());         // remove start spaces
console.log(str.trimEnd());           // remove end spaces

console.log(str.toUpperCase());       // uppercase
console.log(str.toLowerCase());       // lowercase


// ================== SEARCH METHODS ==================
let text = "Hello JavaScript World";

console.log(text.indexOf("Java"));    // position
console.log(text.lastIndexOf("o"));   // last occurrence

console.log(text.includes("Script")); // true/false
console.log(text.startsWith("Hello"));// true
console.log(text.endsWith("World"));  // true

console.log(text.search("Java"));     // index (regex allowed)


// ================== EXTRACT METHODS ==================
console.log(text.slice(0, 5));        // Hello
console.log(text.substring(0, 5));    // Hello
console.log(text.substr(0, 5));       // Hello (deprecated)


// ================== REPLACE METHODS ==================
let msg = "Hello World World";

console.log(msg.replace("World", "JS"));     // first replace
console.log(msg.replaceAll("World", "JS"));  // replace all


// ================== SPLIT & JOIN ==================
let data = "apple,banana,orange";

let arr = data.split(",");
console.log(arr);                    // array

console.log(arr.join("-"));          // join back


// ================== CHARACTER METHODS ==================
let name = "Shubham";

console.log(name.charAt(0));         // S
console.log(name.charCodeAt(0));     // ASCII value
console.log(name.at(-1));            // last character


// ================== CONCAT ==================
let a = "Hello";
let b = "World";

console.log(a.concat(" ", b));


// ================== REPEAT ==================
console.log("Hi ".repeat(3));        // Hi Hi Hi


// ================== PAD METHODS ==================
let num = "5";

console.log(num.padStart(3, "0"));   // 005
console.log(num.padEnd(3, "0"));     // 500


// ================== MATCH & REGEX ==================
let email = "test123@gmail.com";

console.log(email.match(/\d+/));     // extract numbers
console.log(email.matchAll(/\d/g));  // iterator


// ================== NORMALIZE ==================
let str1 = "é";
let str2 = "e\u0301";

console.log(str1 === str2);          // false
console.log(str1.normalize() === str2.normalize()); // true


// ================== VALUE METHODS ==================
let strObj = new String("Hello");

console.log(strObj.valueOf());       // primitive value


// ================== TEMPLATE LITERALS ==================
let user = "Shubham";
console.log(`Hello ${user}`);


// ================== IMPORTANT TRICKY CASES ==================

// Immutable
let s = "Hello";
s[0] = "Y";
console.log(s); // Hello

// Type coercion
console.log("5" + 2); // "52"
console.log("5" - 2); // 3

// Empty string
if ("") {
    console.log("true");
} else {
    console.log("empty string is falsy");
}