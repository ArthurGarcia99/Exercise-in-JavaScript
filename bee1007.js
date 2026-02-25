var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let [A, B, C, D] = lines;

let diferenca = (A * B - C * D)

console.log("DIFERENCA = " + diferenca)