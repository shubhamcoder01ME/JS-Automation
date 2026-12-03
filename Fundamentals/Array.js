let arr = [20, "Shubham", 30, 10, true];

console.log("Original Array:", arr);
console.log("Original Length:", arr.length);

console.log("Index 2:", arr[2]);

// Add at last
arr.push(30);
console.log("After push:", arr);
console.log("Length:", arr.length);

// Add at beginning
arr.unshift(30);
console.log("After unshift:", arr);
console.log("Length:", arr.length);

// Remove from last
arr.pop();
console.log("After pop:", arr);
console.log("Length:", arr.length);

// Remove from beginning
arr.shift();
console.log("After shift:", arr);
console.log("Length:", arr.length);

