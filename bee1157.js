var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let numero = Number(lines[0])

for(let i = 1; i <= numero; i++){
    if(numero % i === 0){
        console.log(i)
    }
}
