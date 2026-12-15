function startsAndEndsSame(str) {
    if (str.length === 0) {
        return false;
    }

    if (str[0] === str[str.length - 1]) {
        return true;
    } else {
        return false;
    }
}

console.log(startsAndEndsSame("radar"));
console.log(startsAndEndsSame("hello"));