var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let j = 1
let soma = 0

for(let i = 1; i <= 100; i++){
    soma+= j/i    
}

console.log(soma.toFixed(2))