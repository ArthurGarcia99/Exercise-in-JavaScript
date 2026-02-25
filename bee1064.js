var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let positivos = 0
let somapositivos = 0

for(let i = 0; i < 6; i++){
    let numero = Number(lines[i].trim())
    if(numero > 0){
        positivos++
        somapositivos+= numero
    }
}
let media = somapositivos/positivos

console.log(positivos + " valores positivos")
console.log(media.toFixed(1))


