var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let [a, b] = lines;

let soma = Number(a) + Number(b)

console.log("SOMA = " + soma)
