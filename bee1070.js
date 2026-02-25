var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let numero = Number(lines[0].trim())

if(numero % 2 === 0){
    for(let i = numero+1; i <= numero+11; i++){
        if(i % 2 !== 0){
            console.log(i)
        }
    }
}
else{
    for(let i = numero; i <= numero+10; i++){
        if(i % 2 !== 0){
            console.log(i)
        }
    }
}
