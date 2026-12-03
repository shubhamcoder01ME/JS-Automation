// ================== FUNCTIONS IN JAVASCRIPT ==================

// Function = reusable block of code


// ================== 1. FUNCTION DECLARATION ==================
function greet() {
    console.log("Hello");
}
greet();


// ================== 2. FUNCTION WITH PARAMETERS ==================
function add(a, b) {
    return a + b;
}
console.log(add(5, 3)); // 8


// ================== 3. FUNCTION EXPRESSION ==================
const multiply = function (a, b) {
    return a * b;
};
console.log(multiply(2, 4)); // 8


// ================== 4. ARROW FUNCTION ==================
const sum = (a, b) => a + b;
console.log(sum(10, 5)); // 15


// ================== 5. DEFAULT PARAMETERS ==================
function greetUser(name = "Guest") {
    console.log("Hello " + name);
}
greetUser(); // Hello Guest


// ================== 6. REST PARAMETERS ==================
function total(...numbers) {
    return numbers.reduce((acc, n) => acc + n, 0);
}
console.log(total(1, 2, 3, 4)); // 10


// ================== 7. CALLBACK FUNCTION ==================
function processUser(name, callback) {
    console.log("Processing " + name);
    callback();
}

processUser("Shubham", () => {
    console.log("Callback executed");
});


// ================== 8. HIGHER ORDER FUNCTION ==================
function calculator(a, b, operation) {
    return operation(a, b);
}

console.log(calculator(5, 3, (x, y) => x + y)); // 8


// ================== 9. ANONYMOUS FUNCTION ==================
setTimeout(function () {
    console.log("Hello after 1 sec");
}, 1000);


// ================== 10. IMMEDIATELY INVOKED FUNCTION (IIFE) ==================
(function () {
    console.log("IIFE executed");
})();


// ================== 11. FUNCTION HOISTING ==================

// Works
sayHello();

function sayHello() {
    console.log("Hoisted function");
}

// Not hoisted
// sayHi(); // Error
const sayHi = function () {
    console.log("Not hoisted");
};


// ================== 12. THIS KEYWORD (BASIC) ==================
const user = {
    name: "Shubham",
    greet: function () {
        console.log(this.name);
    }
};
user.greet(); // Shubham


// ================== TRICKY INTERVIEW QUESTIONS ==================

// 1. Arrow vs Normal function
const obj = {
    name: "Test",
    normal: function () {
        console.log(this.name);
    },
    arrow: () => {
        console.log(this.name);
    }
};

obj.normal(); // Test
obj.arrow();  // undefined (arrow has no own this)


// 2. Return behavior
function test() {
    return
    10;
}
console.log(test()); // undefined


// ================== REAL PLAYWRIGHT USAGE ==================

// Reusable function for login
function login(username, password) {
    console.log(`Login with ${username} and ${password}`);
}

// Validation function
function isTextPresent(text, expected) {
    return text.trim().toLowerCase().includes(expected.toLowerCase());
}

console.log(isTextPresent("  Login Successful  ", "login successful"));