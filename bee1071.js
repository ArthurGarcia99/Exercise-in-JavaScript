var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let x = Number(lines[0])
let y = Number(lines[1])

let somaimpares = 0
if(x > y){
    for(let i = y + 1; i < x; i++){
        if(i % 2 !== 0){
            somaimpares+= i
        }
    }
}else{
    for(let i = x + 1; i < y; i++){
        if(i % 2 !== 0){
            somaimpares+= i
        }
    }
}

console.log(somaimpares)
