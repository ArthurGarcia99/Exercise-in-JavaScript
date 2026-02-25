for (let i = 0; i <= 2.0001; i += 0.2) {

    for (let j = 1; j <= 3; j++) {

        let valorI = i;
        let valorJ = j + i;

        if (Number.isInteger(valorI)) {
            valorI = valorI.toFixed(0);
            valorJ = valorJ.toFixed(0);
        } else {
            valorI = valorI.toFixed(1);
            valorJ = valorJ.toFixed(1);
        }

        console.log(`I=${valorI} J=${valorJ}`);
    }
}