var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let pecas = Number(lines[0])
let [LA, LB] = lines[1].split(" ").map(Number)
let [SA, SB] = lines[2].split(" ").map(Number)

if(((pecas > LA || pecas === LA) && (pecas < LB || pecas === LB)) && ((pecas > SA || pecas === SA) && (pecas < SB || pecas === SB))){
    console.log("possivel")
}else{
    console.log("impossivel")
}
