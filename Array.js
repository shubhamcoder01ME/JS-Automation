// ================== ARRAY IN JAVASCRIPT ==================

let arr = [10, 20, 30, 40];


// ================== BASIC ==================
console.log(arr.length);        // length
console.log(arr[0]);            // access element

arr[1] = 25;                    // update
console.log(arr);


// ================== ADD / REMOVE ==================

// push → add at end
arr.push(50);
console.log(arr);

// pop → remove from end
arr.pop();
console.log(arr);

// unshift → add at beginning
arr.unshift(5);
console.log(arr);

// shift → remove from beginning
arr.shift();
console.log(arr);


// ================== LOOPING ==================

// for loop
for (let i = 0; i < arr.length; i++) {
    console.log(arr[i]);
}

// forEach
arr.forEach((item, index) => {
    console.log(item, index);
});


// ================== SEARCH ==================
let nums = [10, 20, 30, 40];

console.log(nums.indexOf(20));     // index
console.log(nums.includes(30));    // true/false
console.log(nums.find(n => n > 20)); // first match
console.log(nums.findIndex(n => n > 20)); // index


// ================== TRANSFORM ==================
let newArr = nums.map(n => n * 2);
console.log(newArr); // [20,40,60,80]


// ================== FILTER ==================
let filtered = nums.filter(n => n > 20);
console.log(filtered); // [30,40]


// ================== REDUCE ==================
let sum = nums.reduce((acc, curr) => acc + curr, 0);
console.log(sum); // 100


// ================== SORT ==================
let arr2 = [5, 2, 9, 1];

arr2.sort(); // wrong for numbers
console.log(arr2);

arr2.sort((a, b) => a - b); // correct
console.log(arr2);


// ================== REVERSE ==================
arr2.reverse();
console.log(arr2);


// ================== SLICE & SPLICE ==================
let a = [1, 2, 3, 4, 5];

// slice → does not change original
console.log(a.slice(1, 3)); // [2,3]

// splice → modifies original
a.splice(1, 2); // remove 2 elements
console.log(a);


// ================== CONCAT ==================
let x = [1, 2];
let y = [3, 4];

console.log(x.concat(y)); // [1,2,3,4]


// ================== JOIN ==================
let words = ["Hello", "World"];

console.log(words.join(" ")); // Hello World


// ================== FLAT ==================
let nested = [1, [2, [3]]];

console.log(nested.flat(2)); // [1,2,3]


// ================== SOME & EVERY ==================
let check = [10, 20, 30];

console.log(check.some(n => n > 25));  // true
console.log(check.every(n => n > 5));  // true


// ================== FILL ==================
let arr3 = [1, 2, 3];

arr3.fill(0);
console.log(arr3); // [0,0,0]


// ================== FROM ==================
let str = "hello";

console.log(Array.from(str)); // ['h','e','l','l','o']


// ================== ISARRAY ==================
console.log(Array.isArray(arr)); // true


// ================== IMPORTANT TRICKY ==================

// 1. typeof array
console.log(typeof arr); // object

// 2. empty array truthy
if ([]) {
    console.log("Array is truthy");
}

// 3. sort issue
console.log([10, 2, 1].sort()); // wrong result


// ================== REAL PLAYWRIGHT USAGE ==================

// Example: validate list items
let items = ["Home", "About", "Contact"];

items.forEach(item => {
    if (item.toLowerCase().includes("home")) {
        console.log("Found Home");
    }
});

// Example: extract table data
let prices = ["₹100", "₹200", "₹300"];

let numericPrices = prices.map(p => Number(p.replace("₹", "")));
console.log(numericPrices); // [100,200,300]