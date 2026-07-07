const movimientos = [250000, -50000, 120000, -30000, 80000, -10000, 45000];
console.log("Lo que lee Node:", movimientos);
let total = 0;
let cantidadRetiros = 0;

for (let i = 0; i < movimientos.length; i++) {
    total += movimientos[i];
    if (movimientos[i] < 0) {
        cantidadRetiros++;
    }
}

console.log("Total de movimientos del mes: $" + total);
console.log("Cantidad de retiros realizados: " + cantidadRetiros);