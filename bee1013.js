var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let [N1, N2, N3] = lines[0].split(" ").map(Number)

let maiornumero = Number(N1)

if(N2 > maiornumero){
    maiornumero = N2
}

if(N3 > maiornumero){
    maiornumero = N3
}

console.log(maiornumero + " eh o maior")


