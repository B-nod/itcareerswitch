//scope in javascript describes the accessibility or visibility of variables. JavaScript has three types of scope: global scope, function scope, and block scope. Additionally, JavaScript uses lexical scoping, which means that the scope of a variable is determined by its location within the source code, and nested functions have access to variables declared in their outer scope.
//1. global scope
let globalVar = "I am a global variable";
function globalScopeExample() {
    console.log(globalVar); // Output: I am a global variable
}
globalScopeExample();

//2. function scope
function functionScopeExample() {
    let functionVar = "I am a function variable";
    console.log(functionVar); // Output: I am a function variable
}
functionScopeExample();
//console.log(functionVar); // Error: functionVar is not defined

//3. block scope
if (true) {
    let blockVar = "I am a block variable";
    console.log(blockVar); // Output: I am a block variable
}
//console.log(blockVar); // Error: blockVar is not defined

//4. lexical scope
function outerFunction() {
    let outerVar = "I am an outer variable";
    
    function innerFunction() {
        console.log(outerVar); // Output: I am an outer variable
    }
    
    innerFunction();
}
outerFunction();    


// closure in JavaScript is a feature that allows a function to access variables from its outer (enclosing) function's scope, even after the outer function has finished executing. In other words, a closure gives you access to an outer function's scope from an inner function. Closures are created every time a function is created, at function creation time.   
// why closeures are useful in JavaScript:
// 1. Data Privacy: Closures allow you to create private variables that cannot be accessed from outside the function, providing encapsulation and preventing unintended modifications.
// 2. Maintaining State: Closures can be used to maintain state between function calls, allowing you to create functions with persistent data.
// 3. Function Factories: Closures enable the creation of function factories, where you can generate specialized functions based on certain parameters or conditions.
// 4. Callback Functions: Closures are commonly used in asynchronous programming and event handling, allowing you to access variables from the outer scope when the callback is executed.

// example of closure
function outerFunction() {
    let outerVar = "I am an outer variable";
    
    function innerFunction() {
        console.log(outerVar); // Output: I am an outer variable
    }
    
    return innerFunction;
}

const closureExample = outerFunction();
closureExample();   