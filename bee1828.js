var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let quantidade = Number(lines[0])

for(let i = 1; i <= quantidade; i++){
    
    let partes = lines[i].split(" ");
    let sheldon = partes[0];
    let raj = partes[1];
    
    if(sheldon === raj){
        console.log("Caso #" + i + ": De novo!")
    }else if((sheldon === "tesoura" && raj === "papel") ||
    (sheldon === "tesoura" && raj === "lagarto") ||
    (sheldon === "papel" && raj === "pedra") ||
    (sheldon === "papel" && raj === "Spock") ||
    (sheldon === "pedra" && raj === "lagarto") ||
    (sheldon === "pedra" && raj === "tesoura") ||
    (sheldon === "lagarto" && raj === "Spock") ||
    (sheldon === "lagarto" && raj === "papel") ||
    (sheldon === "Spock" && raj === "tesoura") ||
    (sheldon === "Spock" && raj === "pedra")){
        console.log("Caso #" + i + ": Bazinga!")
    }else{
        console.log("Caso #" + i + ": Raj trapaceou!")
    }
}
