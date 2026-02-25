var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let qnt = Number(lines[0])
let j = 1

for(let i = 1; i <= qnt; i++){
    let vetor = []
    vetor[0] = j
    j = j + 1
    vetor[1] = j
    j = j + 1
    vetor[2] = j
    vetor = vetor.join(" ")
    console.log(vetor + " PUM")
    j = j + 2
}
