
let arr = [10, 20, 10, 30, 20, 10, 40, 30];

// ======================================
// APPROACH 1: Nested for loop + Tracking Array
// Basic approach
// ======================================

console.log("Approach 1: Using Nested For Loop");

let visited = [];

for (let i = 0; i < arr.length; i++) {

    // Check whether the element is already counted
    if (!visited.includes(arr[i])) {

        let count = 1;

        // Compare current element with remaining elements
        for (let j = i + 1; j < arr.length; j++) {

            if (arr[i] === arr[j]) {
                count++;
            }
        }

        // Print the element and its frequency
        console.log(arr[i] + " = " + count);

        // Store the element to avoid counting it again
        visited.push(arr[i]);
    }
}


// ======================================
// APPROACH 2: Map + forEach()
// Intermediate approach
// ======================================

console.log("\nApproach 2: Using Map + forEach");

let frequency = new Map();

// Calculate frequency of each element
arr.forEach((value) => {

    if (frequency.has(value)) {

        // Increase existing count
        frequency.set(value, frequency.get(value) + 1);

    } else {

        // Set initial count
        frequency.set(value, 1);
    }

});

// Display frequency
frequency.forEach((count, value) => {
    console.log(value + " = " + count);
});
