var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let soma = 1
let j = 2

for(let i = 3; i <= 39; i+=2){
    soma+= i/j
    j = j * 2
}

console.log(soma.toFixed(2))