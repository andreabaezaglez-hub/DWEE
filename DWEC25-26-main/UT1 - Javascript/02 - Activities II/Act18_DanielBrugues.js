"use strict"
{
    /**
     * Programa una función que te devuelva el texto recortado según el número 
     * de caracteres indicados, pe. miFunción("Hola Mundo", 4) devolverá "Hola".
     */

    function cortaTexto(frase, cantidadACortar) {
        return frase.slice(0, cantidadACortar);
    }

    let frase = prompt("Introduce tu frase");

    let cantidadACortar = NaN;
    while (isNaN(cantidadACortar) || cantidadACortar <= 0) {
        let input = prompt("¿Cuántos carácteres se debe cortar?");
        cantidadACortar = parseInt(input);
        if (isNaN(cantidadACortar) || cantidadACortar <= 0) {
            console.log("Entrada inválida.");
        }
    }

    console.log(cortaTexto(frase, cantidadACortar));
}