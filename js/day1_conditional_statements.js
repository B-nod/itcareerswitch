// Conditional statements are used to perform different actions based on different conditions. In JavaScript, we can use if, else if, and else statements to create conditional logic.

// 1. if statement
let num = 10;

if (num > 0) {
    console.log("The number is positive."); // Output: The number is positive.
}

// 2. if-else statement
let age = 17;

if (age >= 18) {
    console.log("You are eligible to vote.");
} else {
    console.log("You are not eligible to vote."); // Output: You are not eligible to vote.
}

// 3. if-else if-else statement
let score = 85;

if (score >= 90) {
    console.log("Grade: A");
} else if (score >= 80) {
    console.log("Grade: B"); // Output: Grade: B
} else if (score >= 70) {
    console.log("Grade: C");
} else {
    console.log("Grade: D");
}  

// why switch statement is used instead of if else statement because switch statements are often more readable and easier to manage when dealing with multiple conditions that depend on the same variable. They allow for a cleaner syntax and can improve performance in some cases, especially when there are many possible values to check against.

// 4. switch statement
let fruit = "apple";

switch (fruit) {
    case "banana":
        console.log("Bananas are yellow.");
        break;
    case "apple":
        console.log("Apples are red."); // Output: Apples are red.
        break;
    case "orange":
        console.log("Oranges are orange.");
        break;
    default:
        console.log("Unknown fruit.");
}           