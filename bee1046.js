var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let [I, F] = lines[0].trim().split(" ").map(Number)
let duracao = 0

if(I < F){
    duracao = F - I
}else if(I > F){
    duracao = (24 - I) + F
}else{
    duracao = 24
}


console.log("O JOGO DUROU " + duracao + " HORA(S)")


