let arr = [2, 4, 3, 5, 7, 8, 1];
let target = 9;

//output [[2, 7], [4, 5], [8, 1]]
let res =[];
for (let i = 0; i < arr.length; i++) {
    for (let j = i+1; j < arr.length; j++) {
        if (arr[i]+arr[j]==target && arr[i]!==arr[j]) {
            res.push([arr[i], arr[j]]);
        }
        
    }
}
console.log(res)