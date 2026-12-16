// 4. Basic Strings & Arrays
// Tests .length, indexing ([0]), and built-in methods.

// Task 9: First and Last Item. Write a function getFirstAndLast(arr) that takes an array 
//         (e.g., ["apple", "banana", "cherry"]) and returns a new array with just the first and last items 
//         (["apple", "cherry"]).

function getFirstAndLast(arr) {
    let first = arr[0];
    let last = arr[arr.length - 1];

    return [first, last];
}

console.log(getFirstAndLast(["apple", "banana", "cherry"]));
console.log(getFirstAndLast([10, 20, 30, 40]));


// Task 10: Shout It Out. Write a function makeLoud(text) that takes a string like "hello" and returns it 
//          in all uppercase with an exclamation mark ("HELLO!").

function makeLoud(text) {
    let result = text.toUpperCase() + "!";
    return result;
}

console.log(makeLoud("hello"));
console.log(makeLoud("good morning"));