function printZigZag(n) {
    for (let i = 0; i < n; i++) {
        let row = "";

        for (let j = 0; j < 4 * n - 4; j++) {
            if ((i + j) % (2 * n - 2) === n - 2 ||
                (j - i) % (2 * n - 2) === n - 2) {
                row += "*";
            } else {
                row += " ";
            }
        }

        console.log(row);
    }
}

printZigZag(5);