var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let teste = Number(lines[0].trim())

for(let i = 1; i <= teste; i++){
    let numeros = lines[i].split(" ").map(Number)
    let media = ((numeros[0] * 2) + (numeros[1] * 3) + (numeros[2] * 5))/10
    console.log(media.toFixed(1))
}
