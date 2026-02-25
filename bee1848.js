var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.trim().split('\n');

let soma = 0
let grito = 0

for(let i = 0; i < lines.length; i++){
    let linha = lines[i].trim()
    
    if(grito === 3){
        break;
    }
    
    if(linha === "caw caw"){
        console.log(soma)
        grito++
        soma = 0
    }else{
        if(linha[0] === "*"){
            soma+= 4
        }
        
        if(linha[1] === "*"){
            soma+= 2
        }
        
        if(linha[2] === "*"){
            soma+= 1
        }
    }
}
