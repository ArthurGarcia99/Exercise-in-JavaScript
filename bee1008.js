var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let [number, horas, qntrecebe] = lines;

let salario = Number(qntrecebe) * Number(horas)

console.log("NUMBER = " + number)
console.log("SALARY = U$ " + salario.toFixed(2))

