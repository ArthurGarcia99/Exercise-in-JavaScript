var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let [nome, salario, vendas] = lines;

let total = Number(salario) + Number(0.15 * vendas)

console.log("TOTAL = R$ " + total.toFixed(2))