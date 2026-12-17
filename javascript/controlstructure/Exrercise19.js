const prompt = require("prompt-sync")();

let num = Number(prompt("Enter a number: "));

let original = num;
let power = num.toString().length;
let sum = 0;

while (num > 0) {

    let digit = num % 10;
    sum = sum + Math.pow(digit, power);
    num = Math.floor(num / 10);
}

if (sum === original) {
    console.log(original + " is an Armstrong number.");
}
else {
    console.log(original + " is not an Armstrong number.");
}