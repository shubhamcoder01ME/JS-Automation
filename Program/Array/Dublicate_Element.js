
// ==================================================
// Q1: Find Duplicate Elements in an Array
// Input: [10, 20, 30, 40, 50, 60, 10, 20, 10]
// Expected Output: [10, 20]


// APPROACH 1: Using Nested For Loop
// Interview approach: Without using Set or filter()

let arr = [10, 20, 30, 40, 50, 60, 10, 20, 10];

// Create an empty array to store duplicate elements.
let dub = [];

// Outer loop: Select one element at a time.
for (let i = 0; i < arr.length; i++) {

    // Inner loop: Compare the selected element
    // with all elements that come after it.
    for (let j = i + 1; j < arr.length; j++) {

        // Check whether both elements are equal.
        if (arr[i] === arr[j]) {

            // Check whether the duplicate is already
            // present in the result array.
            if (!dub.includes(arr[i])) {

                // If it is not present, add it to dub.
                dub.push(arr[i]);
            }
        }
    }
}

// Print all unique duplicate elements.
console.log("Approach 1:", dub);
// Output: [10, 20]


// ==================================================
// APPROACH 2: Using filter() + Set
// Interview approach: Using JavaScript array methods

let arr2 = [10, 20, 30, 40, 50, 60, 10, 20, 10];

// Step 1: filter() checks every element in the array.
let duplicateValues = arr2.filter((value, index) => {

    // indexOf() returns the index of the first occurrence.
    // If the current index is different from the first index,
    // it means this element has appeared before.
    return arr2.indexOf(value) !== index;
});

// Step 2: Set removes repeated values from the result.
// Example: [10, 20, 10] becomes [10, 20].

// Step 3: Spread operator (...) converts the Set back into an array.
let uniqueDuplicates = [...new Set(duplicateValues)];

// Print unique duplicate elements.
console.log("Approach 2:", uniqueDuplicates);
// Output: [10, 20]


// How to explain both approaches in an interview
// Approach 1 – Nested loop:

// "I iterate through the array using two loops. The outer loop selects an element, and the inner loop compares it with the remaining elements. If a match is found, I check whether the element already exists in the result array using includes(). If not, I push it into the result."

// Approach 2 – Filter + Set:

// "I use filter() to identify elements whose current index is different from their first occurrence index. This identifies repeated occurrences. Then I use Set to remove repeated values and the spread operator to convert the result back into an array."