"use strict"
{
    /**
     * Programa una función que dado un array devuelva el número más alto y el más bajo de dicho
     * array, p.e. miFuncion([1,5,34,99,-60]) devolverá [99,-60]
     * @param {Array} array Numérico
     * @returns Array con valores más bajos y más altos.
     */

    function mayorYMenorDeVector(array) {
        let mayor = 0, menor = 0;
        array.map(function(numero) {
            numero > mayor ? mayor = numero : undefined;
            numero < menor ? menor = numero : undefined;
        });

        return [mayor, menor];
    }

    const vector = [1, 5, 34, 99, -2, -60];
    console.log(mayorYMenorDeVector(vector));
}