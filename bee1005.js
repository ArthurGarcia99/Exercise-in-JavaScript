let input = require('fs').readFileSync('/dev/stdin', 'utf8')
let lines = input.split("\n");

let [NotaA, NotaB] = lines;

let media = (NotaA * 3.5 + NotaB * 7.5) / 11;

console.log("MEDIA = " + media.toFixed(5))