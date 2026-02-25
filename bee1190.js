var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let O = lines[0].trim()
let i = 1
let matriz = []

for(let l = 0; l < 12; l++){
    matriz[l] = []
    for(let c = 0; c < 12; c++){
        matriz[l][c] = parseFloat(lines[i])
        i++
    }
}

let soma = 0
let cont = 0

for(let l = 0; l < 12; l++){
    for(let c = 7; c <= 11; c++){
        if(c > l && l + c > 11){
            soma += matriz[l][c]
            cont++
        }
    }
}

if(O == "S"){
    console.log(soma.toFixed(1))
}else if(O == "M"){
    console.log((soma/cont).toFixed(1))
}