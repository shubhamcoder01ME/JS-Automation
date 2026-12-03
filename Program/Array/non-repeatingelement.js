let arr = [10, 20, 10, 30, 40, 20];

for (let i = 0; i < arr.length; i++) {
    let find = true;

    for (let j = 0; j < arr.length; j++) {

        if (i !== j && arr[i] === arr[j]) {
            find = false;
            break;
        }
    }

    if (find) {
        console.log(arr[i]);
        break;
    }
}