var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let numero = Number(lines[0].trim())

for(let i = 1; i <= numero; i++){
    let numero1 = Number(lines[i].trim())
    if(numero1 === 0){
        console.log("NULL")
    }
    
    if(numero1 > 0 && numero1 % 2 === 0){
        console.log("EVEN POSITIVE")
    }else if(numero1 > 0 && numero1 % 2 !== 0){
        console.log("ODD POSITIVE")
    }
    
    if(numero1 < 0 && numero1 % 2 === 0){
        console.log("EVEN NEGATIVE")
    }else if(numero1 < 0 && numero1 % 2 !== 0){
        console.log("ODD NEGATIVE")
    }
}
