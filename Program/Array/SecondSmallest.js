let arr = [40, 10, 30, 20, 50];

let small = arr[0];
let secondSmallest = Infinity;

for (let i = 1; i < arr.length; i++) {

    if (arr[i] < small) {
        secondSmallest = small;
        small = arr[i];
    }
    else if (arr[i] > small && arr[i] < secondSmallest) {
        secondSmallest = arr[i];
    }
}

console.log("Second Smallest:", secondSmallest);