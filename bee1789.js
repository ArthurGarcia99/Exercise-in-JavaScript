var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.trim().split('\n');

let quantidade = 0

for(let i = 0; i < lines.length; i++){
    
    if(i % 2 === 0){
        quantidade = Number(lines[i])
    }else{
        let lesmas = lines[i].split(" ").map(Number)
        let maior = Number(lesmas[0])
        for(let j = 1; j < quantidade; j++){
            if(lesmas[j] > maior){
                maior = lesmas[j]
            }
        }
        let nivel = 0
        if(maior < 10){
            nivel = 1
        }else if(maior >= 10 && maior < 20){
            nivel = 2
        }else{
            nivel = 3
        }
        
        console.log(nivel)
    }
}