const prompt = require("prompt-sync")();

let num = Number(prompt("Enter a number: "));
let sum = 0;

do {
    let digit = num % 10;
    sum = sum + digit;
    num = Math.floor(num / 10);
} while (num > 0);

console.log("Sum of digits: " + sum);