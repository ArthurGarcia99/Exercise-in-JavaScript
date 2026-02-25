var input = require("fs").readFileSync("/dev/stdin", "utf8").trim();

let dias = Number(input);

let anos = Math.floor(dias / 365);
dias = dias % 365;

let meses = Math.floor(dias / 30);
dias = dias % 30;

let restantes = dias;

console.log(anos + " ano(s)");
console.log(meses + " mes(es)");
console.log(restantes + " dia(s)");