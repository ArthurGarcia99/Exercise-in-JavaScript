var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let N = parseFloat(lines[0]);
let valor = Math.round(N * 100);

const notas = [10000, 5000, 2000, 1000, 500, 200]; 
const moedas = [100, 50, 25, 10, 5, 1];

console.log("NOTAS:")
for(let i = 0; i < notas.length; i++){
    let qnt = Math.floor(valor/notas[i])
    console.log(qnt + " nota(s) de R$ " + (notas[i]/100).toFixed(2))
    valor -= qnt * notas[i]
}

console.log("MOEDAS:")
for(let i = 0; i < moedas.length; i++){
    let qntm = Math.floor(valor/moedas[i])
    console.log(qntm + " moeda(s) de R$ " + (moedas[i]/100).toFixed(2))
    valor -= qntm * moedas[i]
}