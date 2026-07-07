const movimientos = [250000, -50000, 120000, -30000, 80000, -10000, 45000];

let suma = 0;

for (let i = 0; i < 3; i++) {
    suma += movimientos[i];
}

console.log("Suma de los primeros 3 movimientos: $" + suma);