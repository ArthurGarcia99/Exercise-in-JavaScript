var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let numero = Number(lines[0].trim())

for(let i = 1; i <= numero; i++){
    if(i % 2 === 0){
        console.log(i + "^2 = " + i * i)
    }
}
