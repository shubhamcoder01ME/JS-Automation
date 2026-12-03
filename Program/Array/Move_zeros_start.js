let arr = [0, 10, 0, 20, 30, 0, 40];


let res=[];
let count =0;
for (let i = 0; i < arr.length; i++) {
   if (arr[i]===0) {
     count++;
   }else {
    res.push(arr[i])
   }

    
}

for (let i = 0; i < count; i++) {
    res.unshift(0)
    
}

console.log(res)