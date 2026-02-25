var input = require("fs").readFileSync("/dev/stdin", "utf8");
var lines = input.trim().split("\n");

let N = Number(lines[0]);
let index = 1;

for (let i = 0; i < N; i++) {

    let [A, B, C] = lines[index].split(" ");

    A = Number(A);
    B = Number(B);
    C = Number(C);

    let media = (A * 2 + B * 3 + C * 5) / 10;

    console.log(media.toFixed(1));

    index++;
}