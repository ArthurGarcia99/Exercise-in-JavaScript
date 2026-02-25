var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let i = 0
let codigo = 1
let qntgrenais = 0
let VI = 0
let VG = 0
let E = 0
let MV = ""

do{
    let [GI, GG] = lines[i].split(" ").map(Number)
    i++
    qntgrenais++
    
    if(GI === GG){
        E++
    }else if(GI > GG){
        VI++
    }else{
        VG++
    }
    
    let valido = false
    while(!valido){
        console.log("Novo grenal (1-sim 2-nao)")
        codigo = Number(lines[i])
        i++
        if(codigo === 1 || codigo === 2){
            valido = true
        }
    }
}while(codigo === 1)

if(VI > VG){
    MV = "Inter"
}else{
    MV = "Grêmio"
}

console.log(qntgrenais + " grenais")
console.log("Inter:" + VI)
console.log("Gremio:" + VG)
console.log("Empates:" + E)
console.log(MV + " venceu mais")
