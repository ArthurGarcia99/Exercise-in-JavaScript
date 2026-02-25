var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let [A, B] = lines[0].trim().split(/\s+/)

A = Number(A)
B = Number(B)

let q = Math.trunc(A/B)
let r = A % B

if(r < 0){
    r = r + Math.abs(B)
    if(B > 0){
        q--
    }else{
        q++
    }
}

console.log(q + " " + r)


