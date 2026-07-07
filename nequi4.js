const movimientos = [250000, -50000, 120000, -30000, 80000, -10000, 45000];

let saldo = 0;

for (let i = 0; i < movimientos.length; i++) {
    saldo += movimientos[i];
}

let precioCompra = 200000;

if (saldo >= precioCompra) {
    console.log("Sí puede comprar. Le quedan: $" + (saldo - precioCompra));
} else {
    console.log("No puede comprar. Le faltan: $" + (precioCompra - saldo));
}