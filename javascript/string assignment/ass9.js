function removeNonAlphanumeric(str) {
    let result = "";
    let valid = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

    for (let i = 0; i < str.length; i++) {
        if (valid.includes(str[i])) {
            result = result + str[i];
        }
    }

    return result;
}

console.log(removeNonAlphanumeric("Hello, World! 123."));