var input = require("fs").readFileSync("/dev/stdin", "utf8");
var lines = input.trim().split("\n");

let par = [];
let impar = [];

function imprimir(nome, vetor) {
    for (let i = 0; i < vetor.length; i++) {
        console.log(`${nome}[${i}] = ${vetor[i]}`);
    }
}

for (let i = 0; i < 15; i++) {
    let num = Number(lines[i]);

    if (num % 2 === 0) {
        par.push(num);

        if (par.length === 5) {
            imprimir("par", par);
            par = [];
        }

    } else {
        impar.push(num);

        if (impar.length === 5) {
            imprimir("impar", impar);
            impar = [];
        }
    }
}

imprimir("impar", impar);
imprimir("par", par);