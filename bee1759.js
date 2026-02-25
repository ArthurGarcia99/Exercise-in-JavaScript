var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let quantidade = Number(lines[0])
let frase = ""

for(let i = 0; i < quantidade; i++){
    frase += "Ho "
}
frase = frase.trim() + "!"

console.log(frase)