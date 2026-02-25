var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let j = 7
let i = 1

for(let l = 0; l < 5; l++){
    j = 7
    for(let m = 0; m < 3; m++){
        console.log("I=" + i + " J=" + j)
        j-= 1
    }
    i+= 2
}

