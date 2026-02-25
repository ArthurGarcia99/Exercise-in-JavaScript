var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let valorespositivos = 0

for(let i = 0; i < 6; i++){
    numero = Number(lines[i].trim())
    if(numero > 0){
        valorespositivos++
    }
}

console.log(valorespositivos + " valores positivos")
