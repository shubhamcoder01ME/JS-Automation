
let arr = [10, 20, 10, 30, 40, 20];

console.log("========== APPROACH 1: NESTED FOR LOOP ==========");

{
    let res = [];

    for (let i = 0; i < arr.length; i++) {
        let count = 0;

        for (let j = 0; j < arr.length; j++) {
            if (i !== j && arr[i] === arr[j]) {
                count++;
            }
        }

        if (count === 0) {
            res.push(arr[i]);

            // Remove break to find all non-repeating elements
            break; // Finds only the first non-repeating element
        }
    }

    console.log("Approach 1:", res[0]);
}


console.log("========== APPROACH 2: MAP ==========");

{
    let map = new Map();

    // Step 1: Count frequency
    for (let i = 0; i < arr.length; i++) {
        map.set(arr[i], (map.get(arr[i]) || 0) + 1);
    }

    // Step 2: Find first non-repeating element
    for (let i = 0; i < arr.length; i++) {
        if (map.get(arr[i]) === 1) {
            console.log("Approach 2:", arr[i]);
            break;
        }
    }
}
