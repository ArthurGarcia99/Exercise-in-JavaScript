var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let valores = lines[0].trim().split(" ").map(Number);

let a = valores[0]
let b = valores[1]
let c = valores[2]

let ordenados = [a, b, c]

ordenados.sort((x,y) => x-y)

console.log(ordenados[0])
console.log(ordenados[1])
console.log(ordenados[2])

console.log("")

console.log(a)
console.log(b)
console.log(c)