// Loops run block of code multiple times until a specified condition is met. There are different types of loops in JavaScript, including for loops, while loops, and do-while loops.

// 1. for loop
for (let i = 0; i <=10 ; i++) {
    if (i % 2 === 0) {
        console.log(i + " is even."); // Output: 0 is even., 2 is even., 4 is even., 6 is even., 8 is even., 10 is even.
    }else {
        console.log(i + " is odd."); // Output: 1 is odd., 3 is odd., 5 is odd., 7 is odd., 9 is odd.
    }
}

// 2. while loop
let j = 0;
while (j < 5) {
    console.log(j); // Output: 0, 1, 2, 3, 4
    j++;
}

const password = "1234";
let inputPassword = "";

while (inputPassword !== password) {
    inputPassword = prompt("Enter the password:"); // Prompt the user to enter the password
}

console.log("Access granted!"); // Output: Access granted! (when the correct password is entered)
// 3. do-while loop works similarly to the while loop, but it guarantees that the code block will be executed at least once, even if the condition is false. The condition is checked after the code block has been executed.  show the difference between while and do while loop by giving an example here is an example of a while loop and a do-while loop that demonstrates the difference between the two:
// Example of a while loop
let x = 10;
while (x < 5) {
    console.log("This will not be printed because the condition is false.");
    x++;
}

// Example of a do-while loop
let y = 10;
do {
    console.log("This will be printed once, even though the condition is false.");
    y++;
} while (y < 5);

let k = 0;
do {
    console.log(k); // Output: 0, 1, 2, 3, 4
    k++;
} while (k < 5);

// for of loop is used to iterate over the properties of an object. It allows you to access each property key in the object one by one. Here's an example of how to use a for...of loop with an object:
let person = {
    firstName: "John",
    lastName: "Doe",
    age: 30,
    isStudent: true
};

for (let key of Object.keys(person)) {
    console.log(key + ": " + person[key]);
}

// Output:
// firstName: John
// lastName: Doe
// age: 30
// isStudent: true

// for each loop is used to iterate over the elements of an array. It allows you to access each element in the array one by one. Here's an example of how to use a for...each loop with an array:           
let fruits = ["apple", "banana", "orange"];
fruits.forEach(function(fruit) {
    console.log(fruit);
});
// Output:
// apple
// banana
// orange   

// comparing loops
// for: best for known iterations or when you need an index.
// while: use when the condition depends on external inpurt or is unknown.
// do-while: ensures the block runs at least once.
// forEach: IDEAL FOR ARRAYS WHEN YOU WANT TO APPLY A FUNCTION TO EACH ELEMENT.
// for-of: clean and easy to iterate over iterable objects like arrays, strings, maps, and sets.