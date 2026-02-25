var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let raio = parseFloat(lines);
let n = 3.14159

let area = n * (Number(raio) * Number(raio))

console.log("A=" + area.toFixed(4))