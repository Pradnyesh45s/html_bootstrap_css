const prompt = require("prompt-sync")();

let num = Number(prompt("Enter a number: "));

console.log("Divisors are:");

for (let i = 1; i <= num; i++) {

    if (num % i === 0) {
        console.log(i);
    }
}