
let arr1 = [10, 20, 30, 40, 50];
let arr2 = [20, 40, 60, 80, 50];

let result = [];
let visited = [];

for (let i = 0; i < arr1.length; i++) {

    // Avoid processing the same element again
    if (!visited.includes(arr1[i])) {

        for (let j = 0; j < arr2.length; j++) {

            // Compare elements from both arrays
            if (arr1[i] === arr2[j]) {

                // Store common element
                result.push(arr1[i]);

                // Mark element as visited
                visited.push(arr1[i]);
                
                // No need to check further for this element
                break;
            }
        }
    }
}

console.log(result);

//2nd approach using for each loop
let arr3 = [10, 20, 30, 40, 50];
let arr4 = [20, 40, 60, 80, 50];

let set2 = new Set(arr4);
let result2 = new Set();

arr3.forEach((value) => {

    if (set2.has(value)) {

        result2.add(value)

    }

});

console.log([...result2]);