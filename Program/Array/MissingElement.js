
let arr = [1, 2, 4, 6, 7, 9];

console.log("========== APPROACH 1: WHILE LOOP ==========");

{
    let res = [];
    let count = arr[0];

    for (let i = 0; i < arr.length; i++) {
        while (count < arr[i]) {
            res.push(count);
            count++;
        }
        count++;
    }

    console.log("Approach 1:", res);
}


console.log("========== APPROACH 2: NESTED FOR LOOP ==========");

{
    let res = [];

    for (let i = arr[0]; i <= arr[arr.length - 1]; i++) {
        let found = false;

        for (let j = 0; j < arr.length; j++) {
            if (i === arr[j]) {
                found = true;
                break;
            }
        }

        if (!found) {
            res.push(i);
        }
    }

    console.log("Approach 2:", res);
}


console.log("========== APPROACH 3: INCLUDES METHOD ==========");

{
    let res = [];

    for (let i = arr[0]; i <= arr[arr.length - 1]; i++) {
        if (!arr.includes(i)) {
            res.push(i);
        }
    }

    console.log("Approach 3:", res);
}
