var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let raio = parseFloat(lines);
let pi = 3.14159

let volume = (4/3.0) * Number(pi) * (Number(raio) * Number(raio) * Number(raio))

console.log("VOLUME = " + volume.toFixed(3))