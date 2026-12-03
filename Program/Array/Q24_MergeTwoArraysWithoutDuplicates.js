let arr1 = [1, 2, 3, 4];
let arr2 = [3, 4, 5, 6];

/* Expected output:
[1, 2, 3, 4, 5, 6]
*/

let res = [...arr1];

for (let i = 0; i < arr2.length; i++) {
    let found =false;
    for (let j = 0; j < arr1.length; j++) {
        if (arr1[j]===arr2[i]) {
          found =true;
          break;
        }
            
        }
        if (!found) {
            res.push(arr2[i])
        }
    }

    console.log(res)
    
