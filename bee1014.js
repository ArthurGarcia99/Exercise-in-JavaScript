var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n').map(Number);

let [km, litros] = lines;

let kml = km/litros

console.log(kml.toFixed(3) + " km/l")