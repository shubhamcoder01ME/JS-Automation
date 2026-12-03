let a=[1,2,3,4,5];
console.log(a);

console.log(a.length);

console.log(a[1]);

a[5]=4;
console.log(a);

a[100]=40;

console.log(a[1]);

a.push('abc');
console.log(a);

a.pop();
console.log(a);

a.unshift('aaa')
console.log(a);

a.shift();
console.log(a);

for(i=0;i<=a.length;i++){
    let e=a[i];
    console.log(e);
}

a.forEach((i,e)=>
{
    let c=i,e;
    console.log(c);
});