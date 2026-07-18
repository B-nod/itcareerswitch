// array is a data structure that can hold multiple values. It is a collection of elements, where each element can be of any data type (e.g., numbers, strings, objects, etc.). Arrays are ordered, meaning that the elements have a specific order and can be accessed using their index (position) in the array. The index starts at 0 for the first element, 1 for the second element, and so on.

// 1. Creating an Array
let fruits = ["apple", "banana", "orange"];
console.log(fruits); // Output: ["apple", "banana", "orange"]

// 2. Accessing Array Elements
console.log(fruits[0]); // Output: apple
console.log(fruits[1]); // Output: banana
console.log(fruits[2]); // Output: orange

// 3. Modifying Array Elements
fruits[1] = "grape";
console.log(fruits); // Output: ["apple", "grape", "orange"]

// 4. Array Length
console.log(fruits.length); // Output: 3

// 5. Adding Elements to an Array
fruits.push("kiwi"); // Adds to the end
console.log(fruits); // Output: ["apple", "grape", "orange", "kiwi"]

// array methods
// 1. forEach() method  
fruits.forEach(function(fruit) {
    console.log(fruit);
});
// Output:
// apple
// grape
// orange
// kiwi

// 2. map() method
let upperCaseFruits = fruits.map(function(fruit) {
    return fruit.toUpperCase();
});
console.log(upperCaseFruits); // Output: ["APPLE", "GRAPE", "ORANGE", "KIWI"]

// 3. filter() method
let longFruits = fruits.filter(function(fruit) {
    return fruit.length > 5;
});
console.log(longFruits); // Output: ["orange"]

// 4. reduce() method
let totalLength = fruits.reduce(function(accumulator, fruit) {
    return accumulator + fruit.length;
}, 0);              
console.log(totalLength); // Output: 20 (total length of all fruit names)   

//push and pop methods  

let numbers = [1, 2, 3];    
numbers.push(4); // Adds 4 to the end of the array  
console.log(numbers); // Output: [1, 2, 3, 4]

numbers.pop(); // Removes the last element (4) from the array  
console.log(numbers); // Output: [1, 2, 3]



// object is a data structure that allows you to store and organize data in key-value pairs. Each key (also called a property) is a unique identifier, and it is associated with a value. Objects are used to represent real-world entities and their attributes. In JavaScript, objects can be created using object literals or constructor functions.

// 1. Creating an Object
let person = {
    firstName: "John",
    lastName: "Doe",
    age: 30,
    isStudent: true
};

console.log(person); // Output: { firstName: "John", lastName: "Doe", age: 30, isStudent: true }

// 2. Accessing Object Properties
console.log(person.firstName); // Output: John
console.log(person["lastName"]); // Output: Doe

// 3. Modifying Object Properties
person.age = 31;
console.log(person.age); // Output: 31

// 4. Adding New Properties         
person.gender = "male";         
console.log(person.gender); // Output: male

// 5. Deleting Properties
delete person.isStudent;
console.log(person); // Output: { firstName: "John", lastName: "Doe", age: 31, gender: "male" }

// 6. Object Methods
person.getFullName = function() {
    return this.firstName + " " + this.lastName;
};

console.log(person.getFullName()); // Output: John Doe

// object methods are functions that are defined as properties of an object. They allow you to perform actions or calculations related to the object. In the example above, `getFullName` is a method that returns the full name of the person by accessing the `firstName` and `lastName` properties of the object using the `this` keyword.


// 7. Iterating Over Object Properties
for (let key in person) {
    console.log(key + ": " + person[key]);
}

// Output:
// firstName: John
// lastName: Doe
// age: 31
// gender: male
// getFullName: function() { ... }      

// 8. Object.keys() and Object.values()
let keys = Object.keys(person); 
console.log(keys); // Output: ["firstName", "lastName", "age", "gender", "getFullName"]

let values = Object.values(person);
console.log(values); // Output: ["John", "Doe", 31, "male", function() { ... }]

// 9. Object.entries()
let entries = Object.entries(person);
console.log(entries); 
// Output: [["firstName", "John"], ["lastName", "Doe"], ["age", 31], ["gender", "male"], ["getFullName", function() { ... }]]   


