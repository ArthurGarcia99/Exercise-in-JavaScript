var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let i = 0

while(true){
    let [M, N] = lines[i].split(" ").map(Number)
    i++;
    
    if(M <= 0 || N <= 0){
        break;
    }
    
    let vetor = []
    let soma = 0
    
    if(M > N){
        while(M >= N ){
            vetor.push(N)
            soma+= N
            N++
        }
        console.log(vetor.join(" ") + " Sum=" + soma)
    }else{
        while(N >= M){
            vetor.push(M)
            soma+= M
            M++
        }
        console.log(vetor.join(" ") + " Sum=" + soma)
    }
}