var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let teste = Number(lines[0])
let vetor = []

for(let i = 1; i <= teste; i++){
    vetor.push(Number(lines[i]))
}

vetor.sort((a, b) => a - b)

let count = 1
for(let i = 1; i <= vetor.length; i++){
    if(vetor[i] === vetor[i - 1]){
        count++
    }else{
        console.log(vetor[i - 1] + " aparece " + count + " vez(es)")
        count = 1
    }
}


