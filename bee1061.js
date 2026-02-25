var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let diainicio = lines[0].trim().split(" ")
let horainicio = lines[1].trim().split(" : ")
let diatermino = lines[2].trim().split(" ")
let horatermino = lines[3].trim().split(" : ")

let total1 = ((Number(diainicio[1]) * 24) * 3600) + (Number(horainicio[0]) * 3600) + (Number(horainicio[1]) * 60) + Number(horainicio[2])
let total2 = ((Number(diatermino[1]) * 24) * 3600) + (Number(horatermino[0]) * 3600) + (Number(horatermino[1]) * 60) + Number(horatermino[2])
let resultado = total2 - total1

let horas = (resultado % 86400) / 3600
let minutos = (resultado % 3600) / 60
let segundos = (resultado % 60)

console.log(Math.floor(resultado/86400) + " dia(s)")
console.log(Math.floor(horas) + " hora(s)")
console.log(Math.floor(minutos) + " minuto(s)")
console.log(Math.floor(segundos) + " segundo(s)")
