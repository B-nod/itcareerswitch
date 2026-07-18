// try and catch block is used to handle exceptions in JavaScript. It allows you to write code that may throw an error and catch that error to prevent the program from crashing.
// The try block contains the code that may throw an error, while the catch block contains the code that will be executed if an error occurs. You can also use the finally block to execute code that should run regardless of whether an error occurred or not.

// Example of try and catch block
try {
    // Code that may throw an error
    let result = riskyOperation();
    console.log("Result: " + result);
} catch (error) {
    // Code to handle the error
    console.error("An error occurred: " + error.message);
} finally {
    // Code that will always run
    console.log("Execution completed.");
}

// In this example, if the riskyOperation() function throws an error, the catch block will handle it and log the error message. The finally block will always execute, regardless of whether an error occurred or not.      