var input = require("fs").readFileSync("/dev/stdin", "utf8").trim();
var lines = input.split("\n");

let N = [];

for (let i = 0; i < 20; i++) {
    N[i] = Number(lines[i]);
}

for (let i = 0; i < 10; i++) {

    let temp = N[i];
    N[i] = N[19 - i];
    N[19 - i] = temp;
}

for (let i = 0; i < 20; i++) {
    console.log(`N[${i}] = ${N[i]}`);
}