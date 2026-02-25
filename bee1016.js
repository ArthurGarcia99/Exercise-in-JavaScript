var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split(" ");

let km = lines.map(Number);

let distancia = km * 2

console.log(distancia + " minutos")