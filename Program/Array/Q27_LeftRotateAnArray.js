let arr = [1, 2, 3, 4, 5];

//output [2, 3, 4, 5, 1]

let res=[];
for (let i = 1; i < arr.length; i++) {
    res.push(arr[i])
    
}
res.push(arr[0])

console.log(res)