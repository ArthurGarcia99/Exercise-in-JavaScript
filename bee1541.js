var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let i = 0
while(true){
    let [A, B, C] = lines[i].split(" ").map(Number)
    i++
    
    if(A === 0){
        break;
    }
    
    let areaC = A * B
    let areaT = (areaC * 100)/C
    let lado = Math.sqrt(areaT)
    lado = Math.floor(lado)
    
    console.log(lado)
}
