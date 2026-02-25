var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.trim().split('\n');

let i = 0;

while (true) {
    let numero = Number(lines[i]);
    i++;

    if (numero === 0) break;

    let matriz = [];

    for (let l = 0; l < numero; l++) {
        let linha = [];
        for (let c = 0; c < numero; c++) {
            let valor = Math.min(l, c, numero - 1 - l, numero - 1 - c) + 1;
            linha.push(valor.toString().padStart(3, " "));
        }
        matriz.push(linha.join(" "));
    }

    console.log(matriz.join("\n"));
    console.log(); // linha em branco entre matrizes
}
