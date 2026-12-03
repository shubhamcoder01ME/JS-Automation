// ================== MAP IN JAVASCRIPT ==================

// ================== 1. CREATE MAP ==================
let map = new Map();

map.set("name", "Shubham");
map.set("age", 25);

console.log(map);


// ================== 2. GET VALUE ==================
console.log(map.get("name")); // Shubham


// ================== 3. SIZE ==================
console.log(map.size); // 2


// ================== 4. CHECK KEY ==================
console.log(map.has("age")); // true
console.log(map.has("city")); // false


// ================== 5. DELETE ==================
map.delete("age");
console.log(map);


// ================== 6. CLEAR ==================
let temp = new Map([["a", 1], ["b", 2]]);
temp.clear();
console.log(temp); // empty


// ================== 7. LOOP MAP ==================
let user = new Map([
    ["name", "Shubham"],
    ["role", "QA"]
]);

// for...of
for (let [key, value] of user) {
    console.log(key, value);
}

// forEach
user.forEach((value, key) => {
    console.log(key, value);
});


// ================== 8. KEYS, VALUES, ENTRIES ==================
console.log(user.keys());    // iterator
console.log(user.values());  // iterator
console.log(user.entries()); // iterator


// ================== 9. CONVERT MAP ==================
let arr = [...user]; // to array
console.log(arr);

let obj = Object.fromEntries(user); // to object
console.log(obj);


// ================== 10. ANY TYPE KEY ==================
let m = new Map();

m.set(1, "number key");
m.set(true, "boolean key");
m.set({ id: 1 }, "object key");

console.log(m);


// ================== TRICKY INTERVIEW QUESTIONS ==================

// 1. Object vs Map
let obj1 = {};
obj1[1] = "one";
obj1["1"] = "string one";

console.log(obj1); // only one key

let map1 = new Map();
map1.set(1, "one");
map1.set("1", "string one");

console.log(map1); // both keys stored separately


// 2. Reference key
let key1 = { a: 1 };
let key2 = { a: 1 };

let testMap = new Map();
testMap.set(key1, "value1");
testMap.set(key2, "value2");

console.log(testMap.size); // 2


// ================== REAL PLAYWRIGHT USAGE ==================

// Example: store test data
let testData = new Map();
testData.set("username", "admin");
testData.set("password", "1234");

console.log(testData.get("username"));


// Example: API response mapping
let response = new Map([
    ["status", 200],
    ["message", "Success"]
]);

if (response.get("status") === 200) {
    console.log("API Passed");
}