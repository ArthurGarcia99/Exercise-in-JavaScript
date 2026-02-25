var input = require("fs").readFileSync("/dev/stdin", "utf8").trim();

let V = Number(input);

let N = [];

N[0] = V;

for (let i = 1; i < 10; i++) {
    N[i] = N[i - 1] * 2;
}

for (let i = 0; i < 10; i++) {
    console.log(`N[${i}] = ${N[i]}`);
}