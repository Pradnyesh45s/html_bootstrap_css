const prompt = require("prompt-sync")();

let randomNumber = Math.floor(Math.random() * 10) + 1;

let guess = 0;

while (guess !== randomNumber) {

    guess = Number(prompt("Guess the number: "));

    if (guess < randomNumber) {
        console.log("Too low! Try again.");
    }
    else if (guess > randomNumber) {
        console.log("Too high! Try again.");
    }
    else {
        console.log("Correct! You guessed the number.");
    }
}