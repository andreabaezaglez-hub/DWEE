"use strict" 
{
    /* Mostrar todos los números impares que hay entre dos números introducidos por el usuario. */

    let num1 = NaN;
    while (isNaN(num1) || num1 <= 0) {
        let input = prompt("Introduce un número ");
        num1 = parseInt(input);
        if (isNaN(num1) || num1 <= 0) {
            console.log("Entrada inválida.");
        }
    }

    let num2 = NaN;
    while (isNaN(num2) || num2 <= 0) {
        let input = prompt("Introduce otro número ");
        num2 = parseInt(input);
        if (isNaN(num2) || num2 <= 0) {
            console.log("Entrada inválida.");
        }
    }

    while (num1 < num2) {
        if (num1 % 2 == 1) { console.log(num1); }
        num1 += 1;
    }
}