var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let pares = 0 , impar = 0, positivos = 0, negativos = 0

for(let i = 0; i < 5; i++){
    let numero = Number(lines[i].trim())
    if(numero > 0){
        positivos++
    }else if(numero < 0){
        negativos++
    }
    if(numero % 2 === 0){
        pares++
    }else{
        impar++
    }
}

console.log(pares + " valor(es) par(es)")
console.log(impar + " valor(es) impar(es)")
console.log(positivos + " valor(es) positivo(s)")
console.log(negativos + " valor(es) negativo(s)")
