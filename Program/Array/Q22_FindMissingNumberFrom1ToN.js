let arr = [3, 1, 3, 5, 6];
let n = 6;

// Method 1: Using includes()
console.log("Using includes():");

for (let i = 1; i <= n; i++) {
    if (!arr.includes(i)) {
        console.log("Missing element:", i);
    }
}

// Method 2: Using sum formula (with duplicate handling)
console.log("Using sum formula:");

let total = n * (n + 1) / 2;
let sum = 0;

for (let i = 0; i < arr.length; i++) {
    let duplicate = false;

    for (let j = 0; j < i; j++) {
        if (arr[i] === arr[j]) {
            duplicate = true;
            break;
        }
    }

    if (!duplicate) {
        sum += arr[i];
    }
}

let uniqueTotal = sum;

let missingCount = 0;

for (let i = 1; i <= n; i++) {
    if (!arr.includes(i)) {
        missingCount++;
    }
}

console.log("Missing elements are:");

for (let i = 1; i <= n; i++) {
    if (!arr.includes(i)) {
        console.log("Missing element:", i);
    }
}

// Method 3: Using nested for loop
console.log("Using nested for loop:");

for (let i = 1; i <= n; i++) {
    let found = false;

    for (let j = 0; j < arr.length; j++) {
        if (arr[j] === i) {
            found = true;
            break;
        }
    }

    if (!found) {
        console.log("Missing element:", i);
    }
}