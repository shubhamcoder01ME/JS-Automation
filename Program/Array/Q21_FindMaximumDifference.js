
let arr = [2, 3, 10, 6, 4, 8, 1];

// APPROACH 1: Using One For Loop

let smallest = arr[0];
let maxDifference1 = 0;

for (let i = 1; i < arr.length; i++) {

    let difference = arr[i] - smallest;

    if (difference > maxDifference1) {
        maxDifference1 = difference;
    }

    if (arr[i] < smallest) {
        smallest = arr[i];
    }
}

console.log("Approach 1:", maxDifference1);


// APPROACH 2: Using Two For Loops

let maxDifference2 = 0;

for (let i = 0; i < arr.length; i++) {

    for (let j = i + 1; j < arr.length; j++) {

        let difference = arr[j] - arr[i];

        if (difference > maxDifference2) {
            maxDifference2 = difference;
        }
    }
}

console.log("Approach 2:", maxDifference2);


// APPROACH 3: Using Reduce

let result = arr.reduce((acc, current) => {

    let difference = current - acc.smallest;

    if (difference > acc.maxDifference) {
        acc.maxDifference = difference;
    }

    if (current < acc.smallest) {
        acc.smallest = current;
    }

    return acc;

}, {
    smallest: arr[0],
    maxDifference: 0
});

console.log("Approach 3:", result.maxDifference);
