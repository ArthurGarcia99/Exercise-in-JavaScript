var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let number = Number(lines[0])
let vetor = []
vetor[0] = 1
vetor[1] = 2

for(let i = 2; i < number; i++){
    vetor[i] = vetor[i-1] + 1    
}

let soma = 1
for(let j = 0; j < number; j++){
    soma*= vetor[j]
}

console.log(soma)