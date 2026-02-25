var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let i = 0

while(true){
    let numero = Number(lines[i])
    i++
    
    if(numero === 0){
        break;
    }
    
    let maior = Math.pow(2, (numero - 1) * 2);
    let T = String(maior).length;

    let matriz = []
    
    for(let l = 0; l < numero; l++){
        let linha = []
        for(let c = 0; c < numero; c++){
            let valor = Math.pow(2, l + c)
            linha.push(valor.toString().padStart(T, " "))
        }
        matriz.push(linha.join(" "))
    }
    
    console.log(matriz.join("\n"));
    console.log();
}
