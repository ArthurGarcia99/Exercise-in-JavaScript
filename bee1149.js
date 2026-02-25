var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let i = 0

while(true){
    let numero = Number(lines[i])
    i++
    
    if(numero === 0){
        break;
    }
    
    let vetor = []
    
    for(let i = 1; i <= numero; i++){
        vetor.push(i)
    }

    console.log(vetor.join(" "))
}
