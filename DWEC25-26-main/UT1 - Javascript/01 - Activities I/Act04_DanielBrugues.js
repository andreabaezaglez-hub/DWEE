"use strict" 
{
    /**
     * Utilizando un bucle, mostrar la suma, el producto y la media de los números introducidos
     * hasta introducir un número negativo y entonces mostrar el resultado.
     */

    let num1 = NaN;
    let num2 = NaN;
    while (true) {
        let input = prompt("Introduce un número ");
        num1 = parseInt(input);
        if (isNaN(num1) || num1 <= 0) { break; }

        input = prompt("Introduce otro número ");
        num2 = parseInt(input);
        if (isNaN(num2) || num2 <= 0) { break; }

        console.log("Suma: " + (num1 + num2));
        console.log("Multiplicación: " + (num1 * num2));
        console.log("Media: " + ((num1 + num2) / 2));
    }
}