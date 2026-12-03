let arr = [1, 2, 3, 4, 5];

//output [5, 1, 2, 3, 4]

let res=[];
for (let i = 0; i < arr.length-1; i++) {
    res.push(arr[i])
    
}
res.unshift(arr[arr.length-1])

console.log(res)