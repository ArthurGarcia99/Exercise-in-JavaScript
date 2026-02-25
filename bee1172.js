var input = require("fs").readFileSync("/dev/stdin", "utf8").trim();
var lines = input.split("\n");

let X = [];

for (let i = 0; i < 10; i++) {

    let num = Number(lines[i]);
    
    if (num <= 0) {
        num = 1;
    }

    X[i] = num;

    console.log(`X[${i}] = ${X[i]}`);
}