var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let L = Number(lines[0])
let T = lines[1].trim()
let matriz = []

let i = 2
 
for(let l = 0; l < 12; l++){
    matriz[l] = []
    for(let c = 0; c < 12; c++){
        matriz[l][c] = parseFloat(lines[i])
        i++
    }
}

let soma = 0
for(let c = 0; c < 12; c++){
    soma+= matriz[L][c]
}

if(T === "S"){
    console.log(soma.toFixed(1))
}else if(T === "M"){
    console.log((soma/12).toFixed(1))
}