
let arr = [10, 20, 10, 30, 20, 40];

// Approach 1: Nested for loop
{
    console.log("1st Approach - Nested For Loop");

    let res = [];

    for (let i = 0; i < arr.length; i++) {
        let found = false;

        for (let j = 0; j < i; j++) {
            if (arr[i] === arr[j]) {
                found = true;
                break;
            }
        }

        if (found === false) {
            res.push(arr[i]);
        }
    }

    console.log(res);
}

// Approach 2: Set + Spread Operator
{
    console.log("2nd Approach - Set + Spread");

    let res = [...new Set(arr)];

    console.log(res);
}

// Approach 3: Set + Normal For Loop
{
    console.log("3rd Approach - Set + For Loop");

    let set = new Set();

    for (let i = 0; i < arr.length; i++) {
        set.add(arr[i]);
    }

    let res = [...set];

    console.log(res);
}
