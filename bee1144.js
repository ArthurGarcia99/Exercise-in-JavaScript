var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let qnt = Number(lines[0])
let j = 1

for(let i = 0; i < qnt; i++){
    let vetor = []
    let vetor2 = []
    vetor[0] = j
    vetor[1] = j * j
    vetor[2] = j * j * j
    vetor2[0] = j
    vetor2[1] = j * j + 1
    vetor2[2] = j * j * j + 1
    vetor = vetor.join(" ")
    vetor2 = vetor2.join(" ")
    console.log(vetor)
    console.log(vetor2)
    j++
}
