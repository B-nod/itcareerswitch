let city = "New York"; // can be reassigned
const PI = 3.14; // cannot be reassigned
var country = "USA"; // can be reassigned, but has function scope and old syntax aviod using it 

// Data types in JavaScript
// 1. String
let full_name = "John Doe"; // can be defined using single or double quotes
console.log(typeof full_name); // Output: string

// 2. Number
let age = 30; // can be an integer or a float
console.log(typeof age); // Output: number

// 3. Boolean
let isStudent = true; // can be true or false
console.log(typeof isStudent); // Output: boolean

// 4. Object - collection of key-value pairs
let person = {
    firstName: "John",
    lastName: "Doe",
    age: 30,
    isStudent: true
};
console.log(typeof person); // Output: object

// 5. Array - ordered list of values
let colors = ["red", "green", "blue"];
console.log(typeof colors); // Output: object

// 6. Null - represents the intentional absence of any object value
let emptyValue = null;
console.log(typeof emptyValue); // Output: object

// 7. Undefined - represents a variable that has been declared but not assigned a value
let notAssigned;
console.log(typeof notAssigned); // Output: undefined