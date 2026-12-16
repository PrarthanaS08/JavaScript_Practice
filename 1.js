/* 1. Variables & Basic Math

Tests const/let, arithmetic operators (+, -, *, /), and returning a value.
Task 1: Minutes to Seconds. Write a function convertToSeconds(minutes) that takes a number of minutes
        and returns the total seconds (e.g., 5 returns 300).  */

function convertToSeconds(minutes){
    let seconds = minutes * 60;
    return seconds;
}

console.log(convertToSeconds(5));
console.log(convertToSeconds(2));
console.log(convertToSeconds(10));

    

/* Task 2: Rectangle Area. Write a function getArea(width, height) that calculates and returns the area
           of a rectangle. */

function getArea(width, height){
    let area = width * height;
    return area;
}

console.log(getArea(5, 10));
console.log(getArea(4, 6));
console.log(getArea(8, 3));


