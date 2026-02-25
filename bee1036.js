var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let [A, B, C] = lines[0].trim().split(" ").map(Number);

let delta = (B * B) - (4 * A * C);

if (delta < 0 || A === 0) {
    console.log("Impossivel calcular");
} else {
    let r1 = (-B + Math.sqrt(delta)) / (2 * A);
    let r2 = (-B - Math.sqrt(delta)) / (2 * A);
    console.log("R1 = " + r1.toFixed(5));
    console.log("R2 = " + r2.toFixed(5));
}
