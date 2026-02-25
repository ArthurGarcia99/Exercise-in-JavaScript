var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let n = Number(lines[0].trim())

for(let i = 1; i <= 10; i++){
    console.log(i + " x " + n + " = " + i * n)
}
