let arr = [1, 2, 2,2, 3, 3, 3, 4, 4, 4, 4];

let maxCount = 0;
let secondCount =0;

let maxElement = 0;
let secondElement = 0;

let visited = [];

for (let i = 0; i < arr.length; i++) {

    if (visited.includes(arr[i])) {
        continue;
    }

        let count = 0;

    for (let j = 0; j < arr.length; j++) {
        if (arr[i] === arr[j]) {
            count++;
        }
    }

     visited.push(arr[i]);

     if (count > maxCount) {
        secondCount = maxCount;
        secondElement = maxElement;

        maxCount = count;
        maxElement = arr[i];
    }
    else if (count > secondCount) {
        secondCount = count;
        secondElement = arr[i];
    }
}

console.log(secondElement);
