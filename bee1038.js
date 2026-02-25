var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let [A, B] = lines[0].trim().split(" ").map(Number)

let codigo = {
    1 : 4,
    2 : 4.5,
    3 : 5,
    4 : 2,
    5 : 1.5
}

let total = B * codigo[A]
console.log("Total: R$ " + total.toFixed(2))