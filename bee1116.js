var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let teste = Number(lines[0])

for(let i = 1; i <= teste; i++){
    let [X, Y] = lines[i].split(" ").map(Number)
    let divisao = 0
    
    if(Y === 0){
        console.log("divisao impossivel")
    }else{
        divisao = X/Y
        console.log(divisao.toFixed(1))
    }
}