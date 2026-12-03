
let arr = [2, 7, 11, 15];
let target = 13;

// Approach 1: Nested For Loop
{
    console.log("1st Approach - Nested For Loop");

    let res = [];
    let pairFound = false;

    for (let i = 0; i < arr.length; i++) {
        for (let j = i + 1; j < arr.length; j++) {

            if (arr[i] + arr[j] === target) {
                res.push(arr[i]);
                res.push(arr[j]);
                pairFound = true;
                break;
            }
        }

        if (pairFound) {
            break;
        }
    }

    console.log(res);
}

// Approach 2: Using Map
{
    console.log("2nd Approach - Using Map");

    let map = new Map();
    let res = [];

    for (let i = 0; i < arr.length; i++) {
        let complement = target - arr[i];

        if (map.has(complement)) {
            res.push(complement);
            res.push(arr[i]);
            break;
        }

        map.set(arr[i], true);
    }

    console.log(res);
}
