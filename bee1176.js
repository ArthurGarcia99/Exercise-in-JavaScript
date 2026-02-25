var input = require("fs").readFileSync("/dev/stdin", "utf8").trim();
var lines = input.split("\n");

let T = Number(lines[0]);

let fib = [];

fib[0] = 0n;
fib[1] = 1n;


for (let i = 2; i <= 60; i++) {
    fib[i] = fib[i - 1] + fib[i - 2];
}

let index = 1;

for (let i = 0; i < T; i++) {

    let N = Number(lines[index]);

    console.log(`Fib(${N}) = ${fib[N]}`);

    index++;
}