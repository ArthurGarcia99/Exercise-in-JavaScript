var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');



for(let i = 0; i < lines.length; i++){
    let [x, y] = lines[i].split(" ").map(Number)
    
    if(x === y){
        break;
    }
    
    if(x > y){
        console.log("Decrescente")
    }else{
        console.log("Crescente")
    }
}
