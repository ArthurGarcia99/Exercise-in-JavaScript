var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let i = 0
let qntnotas = 0
let qntnotasinvalidas = 0
let soma = 0

while(qntnotas < 2 + qntnotasinvalidas){
    let nota = Number(lines[i])
    i++
    qntnotas++
    
    if(nota > 10 || nota < 0){
        console.log("nota invalida")
        qntnotasinvalidas++
    }else{
        soma+= nota
    }
}

let media = 0
media = soma/2
console.log("media = " + media.toFixed(2))