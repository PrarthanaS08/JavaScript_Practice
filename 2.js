// 2. Conditionals (if / else)
// Tests comparison operators (>, <, ===) and basic decision-making.

// Task 3: Even or Odd. Write a function checkEvenOdd(number) that returns "Even" if the number is even,
//         and "Odd" if it is odd. (Hint: Use the % remainder operator).

function checkEvenOdd(number){
    if(number%2===0){
        return "Even";
    }else{
        return "Odd";
    }
}
console.log(checkEvenOdd(39));
console.log(checkEvenOdd(7));
console.log(checkEvenOdd(2));

// Task 4: Voting Eligibility. Write a function canVote(age) that returns true if age is 18 or older, and
//          false if it is under 18.

function canVote(age){
    if (age>=18){
        return "Eligible";
    }else{
        return "Not Eligible"
    }
}
console.log(canVote(39));
console.log(canVote(7));

// Task 5: Larger Number. Write a function findLarger(a, b) that takes two numbers and returns whichever
//         one is bigger. If they are equal, return "Equal".

function findLarger(a, b){
    if (a>b){
        return a;
    } else if (b>a){
        return b;
    }else{
        return "Equal"
    }
}

console.log(findLarger(39, 5));
console.log(findLarger(7, 40));
console.log(findLarger(40, 40));