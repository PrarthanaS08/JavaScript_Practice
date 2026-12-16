// 3. Simple Loops (for)
// Tests basic repetition without complex conditions.

// Task 6: Count to 10. Write a loop that prints the numbers 1 through 10 in the console.

for (let i = 1; i <= 10; i++){
    console.log(i);
    
}
// Task 7: Even Numbers Only. Write a loop that prints only the even numbers between 2 and 20.

for (let i = 2; i <=20; i++){
    if (i%2===0){
        console.log(i);
        
    }
}

// Task 8: Sum of Numbers. Write a function sumUpTo(n) that adds up all numbers from 1 to n and returns
//         the total (e.g., sumUpTo(4) returns 1 + 2 + 3 + 4 = 10).

function sumUpTo(n) {
    let sum=0;
    for (let i=1;i<=n;i++){
        sum+=i;
    }
    return sum
}
console.log(sumUpTo(4));
console.log(sumUpTo(5));