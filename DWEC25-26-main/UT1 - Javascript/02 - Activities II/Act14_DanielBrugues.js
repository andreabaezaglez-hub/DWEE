"use strict" 
{
    /**
     * Programa una función que devuelva el monto final después de aplicar 
     * un descuento a una cantidad dada, pe. miFuncion(1000, 20) devolverá 800
     */

    function aplicaDescuento(precio, descuento) {
        console.log(precio * ((100 - descuento) / 100));
    }

    let precio = NaN;
    while (isNaN(precio) || precio <= 0) {
        let input = prompt("Introduce un precio ");
        precio = parseInt(input);
        if (isNaN(precio) || precio <= 0) {
            console.log("Entrada inválida.");
        }
    }

    let descuento = NaN;
    while (isNaN(descuento) || descuento <= 0) {
        let input = prompt("Introduce el descuento ");
        descuento = parseInt(input);
        if (isNaN(descuento) || descuento <= 0) {
            console.log("Entrada inválida.");
        }
    }

    aplicaDescuento(precio, descuento);
}