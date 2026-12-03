let arr = [1, -2, 3, -4, 5, -6, 7];

//output [-2, -4, -6, 1, 3, 5, 7]

let res =[];
let negative=[]

for (let i = 0; i < arr.length; i++) {
    if (arr[i]>0) {
        res.push(arr[i])
        
    }else{
        negative.push(arr[i])
    }
    
}
res.unshift(...negative)
console.log(res)