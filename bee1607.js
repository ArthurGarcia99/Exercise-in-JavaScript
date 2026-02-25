var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let t = Number(lines[0].trim())


for(let i = 1; i <= t; i++){
    let [A, B] = lines[i].split(" ")
    let total = 0
    
    for(let j = 0; j < A.length; j++){
        let a = A.charCodeAt(j)
        let b = B.charCodeAt(j)
        
        total += (b - a + 26) % 26
    }
    
    console.log(total)
}