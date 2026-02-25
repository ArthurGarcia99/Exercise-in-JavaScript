var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let x = Number(lines[0].trim())

let dentro = 0
let fora = 0
for(let i = 0; i < x; i++){
    let number = Number(lines[i+1].trim())
    if(number >= 10 && number <= 20){
        dentro++
    }else{
        fora++
    }
}

console.log(dentro + " in")
console.log(fora + " out")