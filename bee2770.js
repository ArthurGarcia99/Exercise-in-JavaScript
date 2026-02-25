var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.trim().split('\n');

let index = 0;

while (index < lines.length) {
    let [X, Y, M] = lines[index].trim().split(" ").map(Number);
    index++;

    for (let i = 0; i < M; i++) {
        let [x1, y1] = lines[index].trim().split(" ").map(Number);
        index++;

        if ((x1 <= X && y1 <= Y) || (y1 <= X && x1 <= Y)) {
            console.log("Sim");
        } else {
            console.log("Nao");
        }
    }
}
