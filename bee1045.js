var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let [A, B, C] = lines[0].trim().split(" ").map(Number)

let vlados = [A, B, C]
vlados.sort((a, b) => b - a)

A = vlados[0]
B = vlados[1]
C = vlados[2]

if(A >= B+C){
    console.log("NAO FORMA TRIANGULO")
 }else if((A * A) === (B * B) + (C * C)){
    console.log("TRIANGULO RETANGULO")
 }else if((A * A) > (B * B) + (C * C)){
    console.log("TRIANGULO OBTUSANGULO")
 }else if((A * A) < (B * B) + (C * C)){
    console.log("TRIANGULO ACUTANGULO")
    }

    if(A === B && A === C && B === C){
        console.log("TRIANGULO EQUILATERO")
     }else if((A === B) || (A === C) || (B === C)){
        console.log("TRIANGULO ISOSCELES")
}

