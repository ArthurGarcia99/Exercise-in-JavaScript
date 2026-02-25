var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let teste = Number(lines[0])
let j = 1

for(let i = 0; i < teste; i++){
    let [R1, R2] = lines[j].split(" ").map(Number)
    j++
    
    let soma = R1 + R2
    
    console.log(soma)
}
