var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let salario = Number(lines[0].trim())

if(salario <= 400.00){
    let novosalario = salario * 1.15
    let reajuste = salario * 0.15 
    console.log("Novo salario: " + novosalario.toFixed(2))
    console.log("Reajuste ganho: " + reajuste.toFixed(2))
    console.log("Em percentual: 15 %")
}else if(salario >= 400.01 && salario <= 800.00){
    let novosalario = salario * 1.12
    let reajuste = salario * 0.12
    console.log("Novo salario: " + novosalario.toFixed(2))
    console.log("Reajuste ganho: " + reajuste.toFixed(2))
    console.log("Em percentual: 12 %")
}else if(salario >= 800.01 && salario <= 1200.00){
    let novosalario = salario * 1.10
    let reajuste = salario * 0.10
    console.log("Novo salario: " + novosalario.toFixed(2))
    console.log("Reajuste ganho: " + reajuste.toFixed(2))
    console.log("Em percentual: 10 %")
}else if(salario >= 1200.01 && salario <= 2000.00){
    let novosalario = salario * 1.07
    let reajuste = salario * 0.07
    console.log("Novo salario: " + novosalario.toFixed(2))
    console.log("Reajuste ganho: " + reajuste.toFixed(2))
    console.log("Em percentual: 7 %")
}else if(salario > 2000.00){
    let novosalario = salario * 1.04
    let reajuste = salario * 0.04
    console.log("Novo salario: " + novosalario.toFixed(2))
    console.log("Reajuste ganho: " + reajuste.toFixed(2))
    console.log("Em percentual: 4 %")
}
