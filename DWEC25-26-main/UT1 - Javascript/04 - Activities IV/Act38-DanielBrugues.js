"use strict"
{
    /**
     * Programa una función que dado un arreglo de números devuelva un objeto con dos arreglos, 
     * el primero tendrá los numeros ordenados en forma ascendente y el segundo de forma 
     * descendiente, pe. miFuncion([7, 5,7,8,6]) devolverá { asc: [5,6,7,7,8], desc: [8,7,7,6,5] }
     * @param {Array} array Numérico
     * @returns Array con dos arrays internos (ascendente y descendente)
     */

    function ordenaArrays(array) {
        const ascendente = [...array.sort((a, b) => (a - b))];
        const descendente = [...array.sort((a, b) => (b - a))];

        return [ascendente, descendente];
    }

    const vector = [7, 5, 7, 8, 6];

    const arraysOrdenados = ordenaArrays(vector);
    console.log(arraysOrdenados[0]);
    console.log(arraysOrdenados[1]);
}