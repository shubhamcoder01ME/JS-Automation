let arr = [2, 2, 1, 2, 3, 2, 2];


let res=[];
let half=arr.length/2;

for (let i = 0; i < arr.length; i++) {
    count=1;
    for (let j = i+1; j < arr.length; j++) {
       if (arr[i]===arr[j]) {
            count++;
       }
        
    }

    if (count>half&&!res.includes(arr[i])) {
        res.push(arr[i])
    }
    
}

console.log(res);