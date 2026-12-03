let arr = [1, 2, 3, 2, 4, 5, 3, 6];

// Method 1: Using includes()
console.log("Using includes():");

let res1 = [];

for (let i = 0; i < arr.length; i++) {
    if (!res1.includes(arr[i])) {
        res1.push(arr[i]);
    }
}

console.log(res1);


// Method 2: Without using any array methods
console.log("Using nested for loop:");

let res2 = [];

for (let i = 0; i < arr.length; i++) {
    let found = false;

    for (let j = 0; j < res2.length; j++) {
        if (arr[i] === res2[j]) {
            found = true;
            break;
        }
    }

    if (found === false) {
        res2[res2.length] = arr[i];
    }
}

console.log(res2);