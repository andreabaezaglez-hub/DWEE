"use strict"
{
    /**
     * Programa una función que calcule el factorial de un número (El factorial de un entero positivo
     * n, se define como el producto de todos los números enteros positivos desde 1 hasta n), pe.
     * miFuncion(5) devolverá 120.
     * @param {Number} num 
     * @returns Factorial de número
     */
    
    function calculaFactorial(num) {
        let total = 1;
        for (let index = 1; index <= num; index++) {
            total *= index;
        }

        return total;
    }

    console.log(calculaFactorial(5));
}