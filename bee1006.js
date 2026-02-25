var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let [NotaA, NotaB, NotaC] = lines;

let media = (Number(NotaA) * 2 + Number(NotaB) * 3 + Number(NotaC) * 5) / 10

console.log("MEDIA = " + media.toFixed(1))
