let arr = [10, 15, 20, 25, 30, 35, 40];

let Odd=[];
let Even=[];

for (let i = 0; i < arr.length; i++) {
    if (arr[i]%2==0) {
        Even.push(arr[i])
    }else{
        Odd.push(arr[i])
    }
    
}
console.log("Even Element :"+ Even)
console.log("Odd Element :"+ Odd)