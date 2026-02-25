var input = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split(/\s+/);

for(let i = 0; i < input.length; i++) {
    let reclamacoes = Number(input[i])
    
    if(reclamacoes === 0){
        console.log("vai ter copa!")
    }else {
        console.log("vai ter duas!")
    }
}
