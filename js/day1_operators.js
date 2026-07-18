// operators perform operations on values and variables

// 1. Arithmetic Operators
let a = 10;
let b = 5;

console.log(a + b); // Addition: Output: 15
console.log(a - b); // Subtraction: Output: 5
console.log(a * b); // Multiplication: Output: 50
console.log(a / b); // Division: Output: 2
console.log(a % b); // Modulus (Remainder): Output: 0
console.log(a ** b); // Exponentiation: Output: 100000

// 2. Assignment Operators
let c = 20;
c += 5; // Equivalent to c = c + 5
console.log(c); // Output: 25

c -= 10; // Equivalent to c = c - 10
console.log(c); // Output: 15

c *= 2; // Equivalent to c = c * 2
console.log(c); // Output: 30

c /= 3; // Equivalent to c = c / 3
console.log(c); // Output: 10  

// 3.logical Operators  
// && (AND) operator returns true if both operands are true  
let x = true;
let y = false;

console.log(x && y); // Output: false

// || (OR) operator returns true if at least one operand is true  
console.log(x || y); // Output: true

// ! (NOT) operator negates the boolean value  
console.log(!x); // Output: false  


// 4.Comparison Operators
let num1 = 10;
let num2 = 20;

console.log(num1 == num2); // Equal to: Output: false
console.log(num1 != num2); // Not equal to: Output: true
console.log(num1 > num2); // Greater than: Output: false
console.log(num1 < num2); // Less than: Output: true
console.log(num1 >= num2); // Greater than or equal to: Output: false
console.log(num1 <= num2); // Less than or equal to: Output: true

// 5. Ternary Operator is a shorthand for if-else statement. It takes three operands: a condition, a value if the condition is true, and a value if the condition is false.
let age = 18;
let canVote = (age >= 18) ? "Yes" : "No";
console.log(canVote); // Output: Yes    

//6. expression operators
// An expression is a combination of values, variables, operators, and functions that are evaluated to produce a value. 
let d = 5;
let e = 10;
let s = d + e; // The expression d + e evaluates to 15
console.log(s); // Output: 15

let result = 5 * (2 +3); // The expression 5 * (2 + 3) evaluates to 25
let isEven = (result % 2 === 0) ? "Even" : "Odd"; // The expression (result % 2 === 0) evaluates to false, so isEven is assigned the value "Odd"
console.log(isEven); // Output: Odd

// understanding type coercion in JavaScript is important when working with operators. JavaScript automatically converts values to the appropriate type when performing operations, which can lead to unexpected results if not understood properly. For example:
let num = 5;
let str = "10";

console.log(num + str); // Output: "510" (number is coerced to string and concatenated)
console.log(num * str); // Output: 50 (string is coerced to number and multiplied)

// avoiding type coercion issues can be done by explicitly converting values to the desired type using functions like Number(), String(), or Boolean(). For example:
let num3 = 5;
let str1 = "10";

console.log(num3 + Number(str1)); // Output: 15 (string is explicitly converted to number)