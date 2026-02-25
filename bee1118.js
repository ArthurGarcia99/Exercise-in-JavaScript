var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let i = 0
let codigo = 1

do{
    let qntnotas = 0
    let soma = 0

    while(qntnotas < 2){
        let nota = Number(lines[i])
        i++
    
        if(nota > 10 || nota < 0){
           console.log("nota invalida")
        }else{
          soma+= nota
          qntnotas++
     }
    }

    let media = soma/2
    console.log("media = " + media.toFixed(2))
    
    let valido = false
    while(!valido){
        console.log("novo calculo (1-sim 2-nao)")
        codigo = Number(lines[i])
        i++
        if(codigo === 1 || codigo === 2){
            valido = true
        }
    }
}while(codigo === 1)