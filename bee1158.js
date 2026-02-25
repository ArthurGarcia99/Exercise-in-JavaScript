var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let teste = Number(lines[0])

for(let i = 1; i <= teste; i++){
    let [X, Y] = lines[i].split(" ").map(Number)
    let soma = 0
    
    if(X % 2 === 0){
        X++
    }
    
    for(let j = 0; j < Y; j++){
        soma += X
        X+= 2
    }
    console.log(soma)
}