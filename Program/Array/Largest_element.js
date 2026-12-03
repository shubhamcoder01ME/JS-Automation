let arr = [10, 50, 20, 80, 30, 90, 40];

let largest=arr[0];

for(let i=0;i<arr.length;i++){
    if(arr[i]>largest){
    largest=arr[i];
}
}

console.log("largest element"+ largest)


//approach 2

let array = [10, 50, 20, 80, 30, 90, 40];

let largest2 = Math.max(...array);
console.log(largest2)