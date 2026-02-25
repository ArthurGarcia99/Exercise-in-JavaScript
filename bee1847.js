var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let [A, B, C] = lines[0].trim().split(" ")

A = Number(A)
B = Number(B)
C = Number(C)

let emocao = ""

if((A > B) && (B < C || B === C)){
    emocao = ":)"
}else if((A < B) && (B > C || B === C)){
    emocao = ":("
}

let diferenca1 = 0
let diferenca2 = 0

if(C > A || C > B){
    diferenca1 = B - A
    diferenca2 = C - B
    
    if(diferenca1 > diferenca2){
        emocao = ":("
    }else{
        emocao = ":)"
    }
}

let diferenca3 = 0
let diferenca4 = 0

if(A > B || A > C){
    diferenca3 = A - B
    diferenca4 = B - C
    
    if(diferenca4 < diferenca3){
        emocao = ":)"
    }else{
        emocao = ":("
    }
}

if(A === B){
    if(C > B){
        emocao = ":)"
    }else{
        emocao = ":("
    }
}

console.log(emocao)