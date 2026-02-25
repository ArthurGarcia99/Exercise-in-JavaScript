var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let teste = Number(lines[0])

for(let i = 1; i <= teste; i++){
    let numero = Number(lines[i])
    let soma = 0
    
    for(let j = 1; j < numero; j++){
        if(numero % j === 0){
            soma+= j
        }
    }
    
    if(soma === numero){
        console.log(numero + " eh perfeito")
    }else{
        console.log(numero + " nao eh perfeito")
    }
}
