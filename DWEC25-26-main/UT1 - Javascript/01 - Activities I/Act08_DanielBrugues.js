"use strict"
{
    /* Mostrar la tabla de multiplicar de un número introducido por pantalla. */

    let num1 = NaN;
    while (isNaN(num1) || num1 <= 0) {
        let input = prompt("Introduce un número ");
        num1 = parseInt(input);
        if (isNaN(num1) || num1 <= 0) {
            console.log("Entrada inválida.");
        }
    }

    let mult = 0;

    while (mult <= 10) {
        console.log(num1 + " x " + mult + " = " + (num1 * mult))
        mult += 1;
    }
}