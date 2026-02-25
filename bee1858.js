var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let quantidade = lines[0]
let numeros = lines[1].split(" ")
quantidade = Number(quantidade)

let resposta = 1
let menornumero = Number(numeros[0])

for(let i = 1; i < quantidade; i++){
    let numero = Number(numeros[i])
    
    if(numero < menornumero){
        menornumero = numero
        resposta = i + 1
    }
    
}

console.log(resposta)

