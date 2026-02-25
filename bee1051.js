var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let renda = Number(lines[0].trim())

if(renda <= 2000.00){
    console.log("Isento")
}else if(renda >= 2000.01 && renda <= 3000.00){
    let imposto = (renda - 2000.00) * 0.08
    console.log("R$ " + imposto.toFixed(2))
}else if(renda >= 3000.01 && renda <= 4500.00){
    let imposto1 = 1000 * 0.08
    let imposto2 = (renda - 3000) * 0.18
    let total = imposto1 + imposto2
    console.log("R$ " + total.toFixed(2))
}else if(renda > 4500.00){
    let imposto1 = 1000 * 0.08
    let imposto2 = 1500 * 0.18
    let imposto3 = (renda - 4500) * 0.28
    let total = imposto1 + imposto2 + imposto3
    console.log("R$ " + total.toFixed(2))
}
