// function in javascript is a block of code that is designed to perform a particular task. It is executed when "something" invokes it (calls it). Functions are one of the fundamental building blocks in JavaScript. A function in JavaScript can be defined using the `function` keyword, followed by a name, a list of parameters enclosed in parentheses, and a block of code enclosed in curly braces.

// 1. Function Declaration
function greet(name) {
    return "Hello, " + name + "!";
}

console.log(greet("Alice")); // Output: Hello, Alice!

// 2. Function Expression
const add = function(a, b) {
    return a + b;
};

console.log(add(5, 3)); // Output: 8

// 3. Arrow Function (ES6)
const multiply = (x, y) => x * y;

console.log(multiply(4, 6)); // Output: 24

// 4. Function with Default Parameters
function sayHello(name = "Guest") {
    return "Hello, " + name + "!";
}