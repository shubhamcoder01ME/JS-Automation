//simple arrays

var marks=Array(5);

var marks=new Array(20,10,20,10,30)

console.log(marks)

//create array direct storing

var marks =[12,20,30,40,50];

console.log(marks[2])  //It will print the second index element value

marks[2]=22;  //it will modify the 2nd index element value

console.log(marks); //It will print all the element from the index
console.log(marks.length)  //It will show the length of array

//push=It will add one new elemnet in last position
marks.push(99)
console.log(marks)
console.log(marks.length)

//Pop=It is used to remove the element from the last index
marks.pop()
console.log(marks)
console.log(marks.length)

//unshift =It is used to add the eement in the beggening means 0 index
marks.unshift(66)
console.log(marks)
console.log(marks.length)

//indexof()=It will print the index of the value (if the value is not present in array then it will print -1)
const off=marks.indexOf(22)
console.log(off)

//includes()=If the value is present in the array then it will present true else false 
const check=marks.includes(88)
console.log(check)

//slice =It is used to ceate sub array from the main array 
const sub=marks.slice(2,5)
console.log(sub)

//using loop ittrate the array
for (let i = 0; i < marks.length; i++) {
    const element = marks[i];
    console.log(element)
    
}

//using loop add the sum of all the element
let sum =0;
for (let i = 0; i < marks.length; i++) {
    const element = marks[i];
    sum=sum + element
 
    
}
   console.log(sum)

