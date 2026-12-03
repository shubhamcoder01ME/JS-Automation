let arr = [10, 50, 20, 80, 30, 90, 5];

let smallest=arr[0];

for(let i=0;i<arr.length;i++){
    if (arr[i]<smallest) {
        smallest=arr[i];

    }

    
}
console.log(smallest)

//approach 2
let ar = [10, 50, 20, 80, 30, 90, 5];

let small=Math.min(...ar);
console.log(small)