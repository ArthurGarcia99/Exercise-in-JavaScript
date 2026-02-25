var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let qnt = Number(lines[0])
let j = 1

for(let i = 0; i < qnt; i++){
    let vetor = []
    vetor[0] = j
    vetor[1] = j * j
    vetor[2] = j * j * j
    vetor = vetor.join(" ")
    console.log(vetor)
    j++
}
