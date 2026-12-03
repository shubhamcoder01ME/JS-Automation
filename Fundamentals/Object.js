const person = {
    address: "India",
    mobile: "90974088"
};

console.log(person);

// 1. Print key and value together
for (let key in person) {
    console.log(key + " : " + person[key]);
}

// 2. Print key and value separately
for (let key in person) {
    console.log("Key:", key);
    console.log("Value:", person[key]);
}