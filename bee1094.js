var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let teste = Number(lines[0].trim())

let total = 0
let coelhos = 0
let ratos = 0
let sapos = 0

for(let i = 1; i <= teste; i++){
    let casos = lines[i].split(" ")
    total+= Number(casos[0])
    if(String(casos[1]) === "C"){
        coelhos+= Number(casos[0])
    }else if(String(casos[1]) === "R"){
        ratos+= Number(casos[0])
    }else if(String(casos[1]) === "S"){
        sapos+= Number(casos[0])
    }
}
let p1 = (coelhos * 100)/total
let p2 = (ratos * 100)/total
let p3 = (sapos * 100)/total

console.log("Total: " + total + " cobaias")
console.log("Total de coelhos: " + coelhos)
console.log("Total de ratos: " + ratos)
console.log("Total de sapos: " + sapos)
console.log("Percentual de coelhos: " + p1.toFixed(2) + " %")
console.log("Percentual de ratos: " + p2.toFixed(2) + " %")
console.log("Percentual de sapos: " + p3.toFixed(2) + " %")

