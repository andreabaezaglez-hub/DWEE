"use strict"
{
    /**
     * Programa una función que dado un array numérico devuelve otro array con los números  
     * elevados al cuadrado, pe. mi_funcion([1, 4, 5]) devolverá [1, 16, 25]
     * @param {Array} array Numérico
     * @returns Array con valores elevado al cuadrado
     */

    function elevarNumerosArray(array) {
        return array.map((num) => Math.pow(num, 2));
    }

    const vector = [1, 4, 5];
    console.log(elevarNumerosArray(vector));
}