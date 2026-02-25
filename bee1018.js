var input = require('fs').readFileSync('/dev/stdin', 'utf8');

var valor = parseInt(input);

console.log(valor)

let notas = [100, 50, 20, 10, 5, 2, 1]

for(let i = 0; i < notas.length; i++){
    let qnt = Math.floor(valor/notas[i]);
    console.log(qnt + " nota(s) de R$ " + notas[i] + ",00")
    valor = valor % notas[i]
}
