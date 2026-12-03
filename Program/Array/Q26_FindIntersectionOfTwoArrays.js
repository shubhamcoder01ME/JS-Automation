let arr1 = [1, 2, 3, 4, 5, 6, 6];
let arr2 = [4, 5, 6, 7, 8, 9];

let res = [];

for (let i = 0; i < arr1.length; i++) {

    let count = 0;

    for (let j = 0; j < arr2.length; j++) {
        if (arr1[i] === arr2[j]) {
            count++;
            break;
        }
    }

    if (count === 1 && !res.includes(arr1[i])) {
        res.push(arr1[i]);
    }
}

console.log(res);