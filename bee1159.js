var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let i = 0

while(true){
    let X = Number(lines[i])
    i++
    let soma = 0
    
    if(X === 0){
        break;
    }
    
    if(X % 2 !== 0){
        X++
    }
    
    for(let j = 0; j < 5; j++){
        soma += X
        X += 2
    }
    console.log(soma)
}
