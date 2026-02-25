var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let pares = 0

for(let i = 0; i < 5; i++){
    let numero = Number(lines[i].trim())
    if(numero % 2 === 0){
        pares++
    }
}

console.log(pares + " valores pares")
