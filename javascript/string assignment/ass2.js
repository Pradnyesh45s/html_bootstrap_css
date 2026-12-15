function isPalindrome(str) {
    let reverse = "";

    for (let i = str.length - 1; i >= 0; i--) {
        reverse = reverse + str[i];
    }

    return str === reverse;
}

console.log(isPalindrome("madam"));
console.log(isPalindrome("hello"));