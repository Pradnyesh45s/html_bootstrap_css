function splitIntoWords(str) {
    let words = [];
    let word = "";

    for (let i = 0; i < str.length; i++) {
        if (str[i] === " ") {
            if (word !== "") {
                words.push(word);
                word = "";
            }
        } else {
            word = word + str[i];
        }
    }

    if (word !== "") {
        words.push(word);
    }

    return words;
}

console.log(splitIntoWords("This is JavaScript"));