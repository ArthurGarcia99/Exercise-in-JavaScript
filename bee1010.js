var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let [codigoA, numeroA, valorA] = lines[0].split(" ");
let [codigoB, numeroB, valorB] = lines[1].split(" ");

let soma = (Number(numeroA) * Number(valorA)) + (Number(numeroB) * Number(valorB))

console.log("VALOR A PAGAR: R$ " + soma.toFixed(2))