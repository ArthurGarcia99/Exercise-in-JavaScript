var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let [X, Y] = lines[0].split(" ").map(Number)

let vetor = []
 
for(let i = 1; i <= Y; i++){
    vetor.push(i)

    if(vetor.length === X) {
        console.log(vetor.join(" "))
        vetor = []
    }
}
