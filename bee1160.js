var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let teste = Number(lines[0])

for(let i = 1; i <= teste; i++){
    let [PA, PB, G1, G2] = lines[i].split(" ").map(Number)
    let contagem = 0
    
    while(PA <= PB){
        PA =  parseInt(PA + (PA * (G1/100)))
        PB =  parseInt(PB + (PB * (G2/100)))
        contagem++

        if(contagem > 100){
            console.log("Mais de 1 seculo.")
            break;
        }
    }
    
    if(contagem <= 100){
        console.log(contagem + " anos.")
    }
}