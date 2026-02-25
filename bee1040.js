var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let [A, B, C, D] = lines[0].trim().split(" ").map(Number)

let media = ((A * 2) + (B * 3) + (C * 4) + (D * 1))/ 10

console.log("Media: " + media.toFixed(1))
if (media >= 7) {
    console.log("Aluno aprovado.")
} else if (media < 5) {
    console.log("Aluno reprovado.")
} else if (5 <= media <= 6.9){
    console.log("Aluno em exame.")
    let notaexame = parseFloat(lines[1])
    console.log("Nota do exame: " + notaexame.toFixed(1))
    let mediafinal = (notaexame + media)/2
    if (mediafinal >= 5) {
        console.log("Aluno aprovado.")
        console.log("Media final: " + mediafinal.toFixed(1))
    } else if (mediafinal <= 4.9) {
        console.log("Aluno reprovado.")
        console.log("Media final: " + mediafinal.toFixed(1))
    }
}