var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

for(let i = 0; i < lines.length; i++){
    let numero = Number(lines[i])
 
    if(numero % 2 === 0){
        for(let l = 0; l < numero; l++){
            let linha = []
            for(let c = 0; c < numero; c++){
                if(l == c){
                    linha.push(1)
                }else if(l + c == numero - 1){
                    linha.push(2)
                }else{
                    linha.push(3)
                }
            }
            console.log(linha.join(""));
        }
    }else{
        for(let l = 0; l < numero; l++){
            let linha = []
            for(let c = 0; c < numero; c++){
                if(l + c == numero - 1){
                    linha.push(2)
                }else if(l == c){
                    linha.push(1)
                }else{
                    linha.push(3)
                }
            }
            console.log(linha.join(""));
        }
    }
}