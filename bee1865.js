var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let teste = Number(lines[0])

for(let i = 1; i <= teste; i++){
    let [A, B] = lines[i].split(" ")
    
    if(A === "Thor"){
        console.log("Y")
    }else{
        console.log("N")
    }
}
