var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let [A, B] = lines;

let x = Number(A) + Number(B)

console.log("X = " + x)
