const prompt = require("prompt-sync")();

let str = prompt("Enter a string: ");
str = str.toLowerCase();

let vowels = 0;
let consonants = 0;

for (let i = 0; i < str.length; i++) {

    let ch = str[i];

    if (ch === "a" || ch === "e" || ch === "i" ||
        ch === "o" || ch === "u") {
        vowels++;
    }
    else if (ch >= "a" && ch <= "z") {
        consonants++;
    }
}

console.log("Vowels: " + vowels);
console.log("Consonants: " + consonants);