function getFirstWord(str) {
    let word = "";

    for (let i = 0; i < str.length; i++) {
        if (str[i] === " ") {
            break;
        }

        word = word + str[i];
    }

    return word;
}

console.log(getFirstWord("Hello, World!"));