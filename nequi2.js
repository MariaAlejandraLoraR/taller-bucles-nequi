const movimientos = [250000, -50000, 120000, -30000, 80000, -10000, 45000];

let cantidadRecargas = 0;

for (let i = 0; i < movimientos.length; i++) {
    if (movimientos[i] > 100000) {
        cantidadRecargas++;
    }
}

console.log("Recargas mayores a 100k: " + cantidadRecargas);