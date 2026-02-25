var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let [IH, IM, FH, FM] = lines[0].trim().split(" ").map(Number)
let duracaoH = 0, duracaoM = 0

let inicio = IH * 60 + IM
let fim = FH * 60 + FM

let duracao = fim - inicio

if(duracao <= 0){
    duracao += 24 * 60
}

duracaoH = Math.floor(duracao/60)
duracaoM = duracao % 60

console.log("O JOGO DUROU " + duracaoH + " HORA(S) E " + duracaoM + " MINUTO(S)")