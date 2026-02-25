var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let numero = lines[0].trim()

let frase = "LIFE IS NOT A PROBLEM TO BE SOLVED"

console.log(frase.substring(0, numero))
