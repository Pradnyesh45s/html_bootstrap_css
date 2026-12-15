function capitalizeWords(str) {
    let result = "";

    for (let i = 0; i < str.length; i++) {
        if (i === 0 || str[i - 1] === " ") {
            result = result + str[i].toUpperCase();
        } else {
            result = result + str[i];
        }
    }

    return result;
}

console.log(capitalizeWords("hello world from javascript"));