// es6 features in javascript
// 1. let and const
// let allows you to declare block-scoped variables, while const allows you to declare block-scoped constants that cannot be reassigned.
let variable = "I can be reassigned";
variable = "I have been reassigned";
console.log(variable); // Output: I have been reassigned

const constant = "I cannot be reassigned";
// constant = "Trying to reassign"; // Error: Assignment to constant variable.
console.log(constant); // Output: I cannot be reassigned

// 2. Template Literals
// Template literals allow you to create strings with embedded expressions using backticks (`) and ${} syntax.
const name = "Alice";
const greeting = `Hello, ${name}!`;
console.log(greeting); // Output: Hello, Alice!

// 3. Destructuring Assignment
// Destructuring allows you to unpack values from arrays or properties from objects into distinct variables.
const person = { firstName: "John", lastName: "Doe" };
const { firstName, lastName } = person;
console.log(firstName); // Output: John
console.log(lastName); // Output: Doe

const numbers = [1, 2, 3];
const [first, second] = numbers;
console.log(first); // Output: 1
console.log(second); // Output: 2

// nested destructuring
const nestedArray = [1, [2, 3], 4];
const [one, [two, three], four] = nestedArray;
console.log(one); // Output: 1
console.log(two); // Output: 2
console.log(three); // Output: 3
console.log(four); // Output: 4

const nestedObject = { a: 1, b: { c: 2, d: 3 } };
const { a, b: { c, d } } = nestedObject;
console.log(a); // Output: 1
console.log(c); // Output: 2
console.log(d); // Output: 3
    
// 4. Arrow Functions
// Arrow functions provide a shorter syntax for writing functions and lexically bind the `this` value.
const add = (a, b) => a + b;
console.log(add(5, 3)); // Output: 8

// 5. Default Parameters
// Default parameters allow you to specify default values for function parameters.
function greet(name = "Guest") {
    return `Hello, ${name}!`;
}
console.log(greet()); // Output: Hello, Guest!
console.log(greet("Alice")); // Output: Hello, Alice!

// 6. Spread Operator
// The spread operator allows you to expand elements of an array or object into individual elements.
const arr1 = [1, 2, 3];
const arr2 = [...arr1, 4, 5];
console.log(arr2); // Output: [1, 2, 3, 4, 5]

const obj1 = { a: 1, b: 2 };
const obj2 = { ...obj1, c: 3 };
console.log(obj2); // Output: { a: 1, b: 2, c: 3 }

// 7. Rest Parameters
// Rest parameters allow you to represent an indefinite number of arguments as an array.
function sum(...numbers) {
    return numbers.reduce((total, num) => total + num, 0);
}
console.log(sum(1, 2, 3)); // Output: 6
console.log(sum(4, 5, 6, 7)); // Output: 22 