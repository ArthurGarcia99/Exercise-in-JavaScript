var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let teste = Number(lines[0])

for(let i = 1; i <= teste; i++){
    let [X, Y] = lines[i].split(" ").map(Number)
    let somaimpares = 0
    
    if(X == Y){
        console.log("0")
    }else if(Y > X){
        while(X < Y - 1){
            X++
            if(X % 2 !== 0){
                somaimpares+= X
            }
        }
        console.log(somaimpares)
    }
    else{
        while(Y < X - 1){
            Y++
            if(Y % 2 !== 0){
                somaimpares+= Y
            }
        }
        console.log(somaimpares)
    }
}
