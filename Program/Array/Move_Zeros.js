
console.log("========== MOVE ZEROS TO END ==========");

let arr1 = [0, 10, 0, 20, 30, 0, 40];

// APPROACH 1: Normal For Loop
{
    let result = [];
    let count = 0;

    for (let i = 0; i < arr1.length; i++) {
        if (arr1[i] !== 0) {
            result.push(arr1[i]);
        } else {
            count++;
        }
    }

    for (let k = 0; k < count; k++) {
        result.push(0);
    }

    console.log("Approach 1 - Normal For Loop:", result);
}


// APPROACH 2: Filter + For Loop
{
    let result = arr1.filter(value => value !== 0);

    let count = arr1.length - result.length;

    for (let i = 0; i < count; i++) {
        result.push(0);
    }

    console.log("Approach 2 - Filter:", result);
}


// APPROACH 3: Two Pointer Technique
{
    let arr = [...arr1];

    let index = 0;

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] !== 0) {
            arr[index] = arr[i];
            index++;
        }
    }

    while (index < arr.length) {
        arr[index] = 0;
        index++;
    }

    console.log("Approach 3 - Two Pointers:", arr);
}

console.log("========== ALL APPROACHES COMPLETED ==========");
