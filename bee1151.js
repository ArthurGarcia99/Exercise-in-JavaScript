var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let number = Number(lines[0])

let vetor = []
vetor[0] = 0
vetor[1] = 1

for(let i = 2; i < number; i++){
    vetor[i] = vetor[i-1] + vetor[i-2]
}
vetor = vetor.join(" ")

console.log(vetor)