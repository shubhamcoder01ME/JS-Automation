// =====================================================
// INPUT ARRAY
// =====================================================

let arr = [10, 50, 20, 80, 80, 30, 50];


// =====================================================
// APPROACH 1: USING -INFINITY (NORMAL FOR LOOP)
// Time Complexity: O(n)
// Space Complexity: O(1)
// =====================================================

// Initialize both variables with the smallest possible value
let largest1 = -Infinity;
let secondLargest1 = -Infinity;
let foundSecond1 = false;

// Loop through every element
for (let i = 0; i < arr.length; i++) {

    // Check whether current element is greater than largest
    if (arr[i] > largest1) {

        // Previous largest becomes second largest
        secondLargest1 = largest1;

        // Update largest
        largest1 = arr[i];

        // A previous largest exists if it is finite
        if (secondLargest1 !== -Infinity) {
            foundSecond1 = true;
        }

    }

    // Check whether current element is smaller than largest
    // and greater than secondLargest
    else if (arr[i] < largest1 && arr[i] > secondLargest1) {

        // Update secondLargest
        secondLargest1 = arr[i];
        foundSecond1 = true;
    }
}

// Print Approach 1 result
console.log("========== APPROACH 1 ==========");
console.log("Largest:", largest1);
console.log("Second Largest:", foundSecond1 ? secondLargest1 : "Not found");


// =====================================================
// APPROACH 2: WITHOUT INFINITY (NORMAL FOR LOOP)
// Time Complexity: O(n)
// Space Complexity: O(1)
// =====================================================

// Check whether array is empty
let largest2;
let secondLargest2;
let foundSecond2 = false;

if (arr.length > 0) {

    // Initialize largest with first array element
    largest2 = arr[0];

    // Start loop from index 1
    for (let i = 1; i < arr.length; i++) {

        // Check whether current element is greater than largest
        if (arr[i] > largest2) {

            // Previous largest becomes second largest
            secondLargest2 = largest2;
            foundSecond2 = true;

            // Update largest
            largest2 = arr[i];
        }

        // Ignore duplicate largest values
        else if (arr[i] < largest2) {

            // Check whether secondLargest is not found
            // OR current element is greater than secondLargest
            if (!foundSecond2 || arr[i] > secondLargest2) {

                // Update secondLargest
                secondLargest2 = arr[i];
                foundSecond2 = true;
            }
        }
    }

    // Print Approach 2 result
    console.log("========== APPROACH 2 ==========");
    console.log("Largest:", largest2);
    console.log("Second Largest:", foundSecond2 ? secondLargest2 : "Not found");

} else {

    console.log("========== APPROACH 2 ==========");
    console.log("Array is empty");
}


// =====================================================
// APPROACH 3: USING SET() AND SORT()
// Time Complexity: O(n log n)
// Space Complexity: O(n)
// =====================================================

// Step 1: Remove duplicate elements using Set
let uniqueArr3 = [...new Set(arr)];

// Step 2: Sort numbers in descending order
// b - a sorts numbers from largest to smallest
uniqueArr3.sort((a, b) => b - a);

// Step 3: Check whether at least two unique numbers exist
console.log("========== APPROACH 3 ==========");

if (uniqueArr3.length >= 2) {

    // First element is the largest
    let largest3 = uniqueArr3[0];

    // Second element is the second largest
    let secondLargest3 = uniqueArr3[1];

    console.log("Largest:", largest3);
    console.log("Second Largest:", secondLargest3);

} else {

    console.log("Second Largest: Not found");
}