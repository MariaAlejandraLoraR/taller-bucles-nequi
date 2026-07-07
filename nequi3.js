const movimientos = [250000, -50000, 120000, -30000, 80000, -10000, 45000];

let sumaRetiros = 0;
let cantidadRetiros = 0;

for (let i = 0; i < movimientos.length; i++) {
    if (movimientos[i] < 0) {
        sumaRetiros += movimientos[i];
        cantidadRetiros++;
    }
}

let promedio = sumaRetiros / cantidadRetiros;
console.log("Promedio de retiros: $" + promedio);