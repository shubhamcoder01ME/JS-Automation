// ================== CONDITIONAL STATEMENTS ==================

// Used to make decisions in code


// ================== 1. IF STATEMENT ==================
let age = 20;

if (age >= 18) {
    console.log("You are eligible to vote");
}


// ================== 2. IF-ELSE ==================
let num = 10;

if (num % 2 === 0) {
    console.log("Even number");
} else {
    console.log("Odd number");
}


// ================== 3. ELSE-IF LADDER ==================
let marks = 75;

if (marks >= 90) {
    console.log("Grade A");
} else if (marks >= 70) {
    console.log("Grade B");
} else if (marks >= 50) {
    console.log("Grade C");
} else {
    console.log("Fail");
}


// ================== 4. NESTED IF ==================
let userLoggedIn = true;
let isAdmin = false;

if (userLoggedIn) {
    if (isAdmin) {
        console.log("Admin Access");
    } else {
        console.log("User Access");
    }
}


// ================== 5. SWITCH STATEMENT ==================
let day = 2;

switch (day) {
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    default:
        console.log("Invalid day");
}


// ================== 6. TERNARY OPERATOR ==================
let age2 = 16;

let result = (age2 >= 18) ? "Adult" : "Minor";
console.log(result);


// ================== TRICKY INTERVIEW CASES ==================

// 1. Truthy and Falsy values
if (0) {
    console.log("This will not run");
} else {
    console.log("0 is falsy");
}

// falsy values: 0, "", null, undefined, NaN, false


// 2. == vs === in condition
let a = "5";

if (a == 5) {
    console.log("Equal with ==");
}

if (a === 5) {
    console.log("Equal with ===");
} else {
    console.log("Not equal with ===");
}


// 3. Switch without break (fall-through)
let value = 1;

switch (value) {
    case 1:
        console.log("One");
    case 2:
        console.log("Two");
    default:
        console.log("Default");
}
// Output: One Two Default


// 4. Boolean conversion
if ("hello") {
    console.log("Non-empty string is truthy");
}


// ================== FINAL NOTES ==================

// if → single condition
// if-else → two conditions
// else-if → multiple conditions
// switch → multiple fixed values
// ternary → short if-else

// Best Practice:
// Use === for comparison
// Always use break in switch