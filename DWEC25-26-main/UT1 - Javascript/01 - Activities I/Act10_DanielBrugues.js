"use strict"
{
    /**
     * Programa una función que determine si un número es primo (aquel que 
     * solo es divisible por sí mismo y 1) o no, pe. miFuncion(7) devolverá true
     */

    function esPrimo(num) {
        let esPrimo = true;
        
        for (let index = 2; index <= num; index++) {
            if (num % index == 0) {
                if (index != num) { esPrimo = false; }
            }
        }

        return esPrimo;
    }

    let num1 = NaN;
    while (isNaN(num1) || num1 <= 0) {
        let input = prompt("Introduce un número ");
        num1 = parseInt(input);
        if (isNaN(num1) || num1 <= 0) {
            console.log("Entrada inválida.");
        }
    }

    if (esPrimo(num1)) { console.log(num1 + " es primo."); } 
    else { console.log(num1 + " no es primo."); }
}