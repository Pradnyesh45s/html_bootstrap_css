const prompt = require("prompt-sync")();

let num = Number(prompt("Enter a number: "));
let fact = 1;
let i = num;

while (i > 0) {
    fact = fact * i;
    i--;
}

console.log("Factorial of " + num + ": " + fact);