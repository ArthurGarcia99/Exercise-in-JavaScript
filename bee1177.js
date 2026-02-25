var input = require("fs").readFileSync("/dev/stdin", "utf8").trim();

let T = Number(input);

let N = [];

for (let i = 0; i < 1000; i++) {
    N[i] = i % T;
}

for (let i = 0; i < 1000; i++) {
    console.log(`N[${i}] = ${N[i]}`);
}