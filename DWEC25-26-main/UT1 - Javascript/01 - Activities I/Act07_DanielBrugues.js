"use strict"
{
    /* Mostrar todos los números divisores de un número introducido por el usuario. */

    let num1 = NaN;
    while (isNaN(num1) || num1 <= 0) {
        let input = prompt("Introduce un número ");
        num1 = parseInt(input);
        if (isNaN(num1) || num1 <= 0) {
            console.log("Entrada inválida.");
        }
    }

    let divisor = 0

    while (divisor <= num1) {
        if (num1 % divisor == 0) { console.log(divisor); }
        divisor += 1;
    }
}