let arr = [10, 50, 30, 20, 40, 60];

let largest = -Infinity;
let SecondLargeest = -Infinity;
let ThirdLargest = -Infinity;

for (let i = 0; i < arr.length; i++) {

    if (arr[i] > largest) {
        ThirdLargest = SecondLargeest;
        SecondLargeest = largest;
        largest = arr[i];

    } else if (arr[i] > SecondLargeest) {
        ThirdLargest = SecondLargeest;
        SecondLargeest = arr[i];

    } else if (arr[i] > ThirdLargest) {
        ThirdLargest = arr[i];
    }
}

console.log(ThirdLargest);