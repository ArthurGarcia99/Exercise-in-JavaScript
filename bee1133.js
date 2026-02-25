var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let X = Number(lines[0])
let Y = Number(lines[1])

if(Y > X){
    for(let i = X + 1; i < Y; i++){
        if(i % 5 === 2 || i % 5 === 3){
            console.log(i)
        }
    }
}else{
    for(let i = Y + 1; i < X; i++){
        if(i % 5 === 2 || i % 5 === 3){
            console.log(i)
        }
    }
}