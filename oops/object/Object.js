// ================== OBJECT IN JAVASCRIPT ==================

// Object = collection of key-value pairs


// ================== 1. CREATE OBJECT ==================
let user = {
    name: "Shubham",
    age: 25,
    isLoggedIn: true
};

console.log(user);


// ================== 2. ACCESS VALUES ==================
console.log(user.name);       // dot notation
console.log(user["age"]);     // bracket notation


// ================== 3. UPDATE VALUES ==================
user.age = 26;
console.log(user.age);


// ================== 4. ADD NEW PROPERTY ==================
user.city = "Bangalore";
console.log(user);


// ================== 5. DELETE PROPERTY ==================
delete user.isLoggedIn;
console.log(user);


// ================== 6. LOOP OBJECT ==================
for (let key in user) {
    console.log(key, user[key]);
}


// ================== 7. OBJECT METHODS ==================
const person = {
    name: "Shubham",
    greet: function () {
        console.log("Hello " + this.name);
    }
};

person.greet();


// ================== 8. OBJECT KEYS, VALUES, ENTRIES ==================
let obj = { a: 1, b: 2 };

console.log(Object.keys(obj));    // ["a","b"]
console.log(Object.values(obj));  // [1,2]
console.log(Object.entries(obj)); // [["a",1],["b",2]]


// ================== 9. OBJECT ASSIGN ==================
let obj1 = { x: 1 };
let obj2 = { y: 2 };

let merged = Object.assign({}, obj1, obj2);
console.log(merged);


// ================== 10. SPREAD OPERATOR ==================
let merged2 = { ...obj1, ...obj2 };
console.log(merged2);


// ================== 11. NESTED OBJECT ==================
let student = {
    name: "Shubham",
    address: {
        city: "Bangalore",
        pin: 560100
    }
};

console.log(student.address.city);


// ================== 12. OPTIONAL CHAINING ==================
console.log(student.address?.city);      // safe
console.log(student.contact?.phone);     // undefined (no error)


// ================== 13. DESTRUCTURING ==================
let { name, age } = user;
console.log(name, age);


// ================== 14. FREEZE OBJECT ==================
let config = { url: "test.com" };

Object.freeze(config);
// config.url = "new.com"; // not allowed

console.log(config);


// ================== 15. SEAL OBJECT ==================
let settings = { mode: "dark" };

Object.seal(settings);
settings.mode = "light"; // allowed
// settings.newProp = "test"; // not allowed

console.log(settings);


// ================== TRICKY INTERVIEW QUESTIONS ==================

// 1. Object comparison
let a = { x: 1 };
let b = { x: 1 };

console.log(a === b); // false (different reference)


// 2. Reference behavior
let objA = { value: 10 };
let objB = objA;

objB.value = 20;
console.log(objA.value); // 20


// 3. const object
const data = { count: 1 };
data.count = 2; // allowed
console.log(data);


// ================== REAL PLAYWRIGHT USAGE ==================

// Example: API response validation
let response = {
    status: 200,
    data: {
        user: "Shubham"
    }
};

if (response.status === 200 && response.data.user === "Shubham") {
    console.log("API Passed");
}


// Example: dynamic data handling
let userData = {
    name: "Test User",
    role: "Admin"
};

console.log(userData["role"]);