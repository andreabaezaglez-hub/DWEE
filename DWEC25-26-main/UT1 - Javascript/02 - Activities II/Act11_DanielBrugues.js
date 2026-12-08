"use strict" 
{
    /**
     * Programa una función que determine si un número es 
     * par o impar, pe. miFuncion(29) devolverá Impar.
     */

    function esImpar(num) {
        let aDevolver = "";
        num % 2 == 0 ? aDevolver = "Par" : aDevolver("Impar");

        return aDevolver;
    }

    let num1 = NaN;
    while (isNaN(num1) || num1 <= 0) {
        let input = prompt("Introduce un número ");
        num1 = parseInt(input);
        if (isNaN(num1) || num1 <= 0) {
            console.log("Entrada inválida.");
        }
    }

    esImpar(num1);
}