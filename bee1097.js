var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let i = 1

for(let m = 0; m < 5; m++){
    let j = i + 6
    for(let t = 0; t < 3; t++){
        console.log("I=" + i + " J=" + j)
        j-= 1
    }
    i+= 2
}