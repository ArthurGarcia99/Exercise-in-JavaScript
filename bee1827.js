var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.trim().split('\n');

for(let i = 0; i < lines.length; i++){
    let n = Number(lines[i])
    let matriz = []
    
    for(let l = 0; l < n; l++){
        matriz[l] = []
        for(let c = 0; c < n; c++){
            matriz[l][c] = 0
        }
    }
    
    let inicio = Math.floor(n/3)
    let fim = n - inicio - 1
    
    for(let l = 0; l < n; l++){
        for(let c = 0; c < n; c++){
            if(l === c){
                matriz[l][c] = 2
            }
        }
    }
    
    for(let l = 0; l < n; l++){
        for(let c = 0; c < n; c++){
            if(l + c === n - 1){
                matriz[l][c] = 3
            }
        }
    }
    
    for(let i = inicio; i <= fim; i++){
        for(let j = inicio; j <= fim; j++){
            matriz[i][j] = 1
        }
    }
    
    let meio = Math.floor(n/2)
    
    matriz[meio][meio] = 4
    
    for(let l = 0; l < n; l++){
        console.log(matriz[l].join(''))
    }
    
    console.log("")
}
