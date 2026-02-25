var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let teste = Number(lines[0])

for(let i = 1; i <= teste; i++){
    let numero = Number(lines[i])
    let contagem = 0
    
    for(let j = 1; j <= numero; j++){
        if(numero % j === 0){
            contagem++
        }
    }
    
    if(contagem > 2){
        console.log(numero + " nao eh primo")
    }else{
        console.log(numero + " eh primo")
    }
}
