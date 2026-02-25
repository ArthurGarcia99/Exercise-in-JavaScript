var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let [tempo, velocidade] = lines.map(Number)

let litros = (tempo * velocidade)/12

console.log(litros.toFixed(3))