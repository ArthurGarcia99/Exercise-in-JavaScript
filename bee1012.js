var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var [a, b, c] = input.split(" ").map(Number)

let pi = 3.14159

let areaT = (a * c)/ 2
let areaC = pi * c * c
let areaTr = ((a + b) * c) / 2
let areaQ = b * b
let areaR = a * b

console.log("TRIANGULO: " + areaT.toFixed(3))
console.log("CIRCULO: " + areaC.toFixed(3))
console.log("TRAPEZIO: " + areaTr.toFixed(3))
console.log("QUADRADO: " + areaQ.toFixed(3))
console.log("RETANGULO: " + areaR.toFixed(3))