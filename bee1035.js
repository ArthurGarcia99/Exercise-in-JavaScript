var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let [A, B, C, D] = lines[0].trim().split(" ").map(Number)
let mensagem = ""

if((B > C) && (D > A) && (C+D > A+B) && (C > 0) && (D > 0) && (A % 2 === 0)) {
    mensagem = "Valores aceitos"
} else{
    mensagem = "Valores nao aceitos"
}

console.log(mensagem)
