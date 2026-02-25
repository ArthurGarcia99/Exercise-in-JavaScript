var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let i = 0
let soma = 0
let contagem = 0

while(true){
    let idade = Number(lines[i])
    i++
    if(idade <= 0){
        break;
    }
    contagem++
    soma+= idade
}

let media = soma/contagem

console.log(media.toFixed(2))