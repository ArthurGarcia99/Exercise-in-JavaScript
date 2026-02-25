var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let N = Number(lines[0])
let j = 1
let vetor = []

for(let i = 0; i < N; i++){
    X = lines[j].split(" ").map(Number)
    vetor.push(X[i])    
}

let menorvalor = Infinity
let posicao = 0

for(let i = 0; i < N; i++){
    if(vetor[i] < menorvalor){
        menorvalor = vetor[i]
        posicao = i
    }    
}

console.log("Menor valor: " + menorvalor)
console.log("Posicao: " + posicao)

