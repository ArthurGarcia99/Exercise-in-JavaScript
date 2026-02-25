var input = require("fs").readFileSync("/dev/stdin", "utf8").trim();
var lines = input.split("\n");

let A = [];

for (let i = 0; i < 100; i++) {

    let num = Number(lines[i]);

    A[i] = num;

    if (A[i] <= 10) {
        console.log(`A[${i}] = ${A[i].toFixed(1)}`);
    }
}