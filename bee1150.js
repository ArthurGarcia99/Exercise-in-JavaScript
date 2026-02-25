var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let X = Number(lines[0])
let Z

for(let i = 1; i < lines.length; i++){
    if(lines[i] > X){
        Z = Number(lines[i])
        break;
    }
}

let contagem = 1
let soma = 0

while(true){
    soma+= X
    if(soma > Z){
        break;
    }else{
        contagem++
    }
    X++
}

console.log(contagem)