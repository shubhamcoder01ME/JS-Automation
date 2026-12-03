// ================== SET IN JAVASCRIPT ==================

// Set = collection of UNIQUE values


// ================== 1. CREATE SET ==================
let set = new Set();

set.add(10);
set.add(20);
set.add(20); // duplicate ignored

console.log(set); // {10, 20}


// ================== 2. INITIALIZE WITH VALUES ==================
let s = new Set([1, 2, 3, 3, 4]);
console.log(s); // {1,2,3,4}


// ================== 3. SIZE ==================
console.log(s.size); // 4


// ================== 4. CHECK VALUE ==================
console.log(s.has(2)); // true
console.log(s.has(5)); // false


// ================== 5. DELETE VALUE ==================
s.delete(2);
console.log(s); // 2 removed


// ================== 6. CLEAR ALL ==================
let temp = new Set([1, 2, 3]);
temp.clear();
console.log(temp); // empty set


// ================== 7. LOOP SET ==================
let numbers = new Set([10, 20, 30]);

for (let value of numbers) {
    console.log(value);
}

// forEach
numbers.forEach(val => console.log(val));


// ================== 8. CONVERT SET TO ARRAY ==================
let arr = [...numbers];
console.log(arr); // [10,20,30]


// ================== 9. REMOVE DUPLICATES ==================
let nums = [1, 2, 2, 3, 4, 4];

let unique = [...new Set(nums)];
console.log(unique); // [1,2,3,4]


// ================== 10. UNION ==================
let a = new Set([1, 2]);
let b = new Set([2, 3]);

let union = new Set([...a, ...b]);
console.log(union); // {1,2,3}


// ================== 11. INTERSECTION ==================
let intersection = new Set([...a].filter(x => b.has(x)));
console.log(intersection); // {2}


// ================== 12. DIFFERENCE ==================
let difference = new Set([...a].filter(x => !b.has(x)));
console.log(difference); // {1}


// ================== TRICKY INTERVIEW QUESTIONS ==================

// 1. Set allows only unique values
let test = new Set([1, 1, 1]);
console.log(test); // {1}

// 2. Object inside Set (reference check)
let obj1 = { a: 1 };
let obj2 = { a: 1 };

let setObj = new Set([obj1, obj2]);
console.log(setObj.size); // 2 (different references)


// ================== REAL PLAYWRIGHT USAGE ==================

// Example: remove duplicate UI elements
let items = ["Home", "About", "Home", "Contact"];

let uniqueItems = [...new Set(items)];
console.log(uniqueItems);

// Example: validate unique values
if (items.length === uniqueItems.length) {
    console.log("No duplicates");
} else {
    console.log("Duplicates found");
}