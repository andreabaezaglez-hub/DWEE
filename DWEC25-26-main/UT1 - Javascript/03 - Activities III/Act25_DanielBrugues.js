"use strict"
{
    /**
     * Programa una función que reciba un número y evalúe si es capicúa o no (que se lee igual en un sentido que en otro), pe. miFuncion(2002) devolverá true.
     */

    function esCapicua(numero) {
        let str = String(numero);
        return str == str.split("").reverse().join().replaceAll(",", "") ? true : false;
    } 

    let numero = NaN;
    while (isNaN(numero) || numero <= 0) {
        let input = prompt("Introduce un número ");
        numero = parseInt(input);
        if (isNaN(numero) || numero <= 0) {
            console.log("Entrada inválida.");
        }
    }

    console.log(esCapicua(numero));
}