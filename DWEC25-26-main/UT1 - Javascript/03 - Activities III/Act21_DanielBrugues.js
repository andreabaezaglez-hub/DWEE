"use strict"
{
    /**
     * Programa una función que invierta las palabras de una cadena de texto, pe. miFuncion("Hola Mundo") devolverá "odnuM aloH".
     */

    function invierteFrase(frase) {
        return frase.split("").reverse().join('');
    } 
    
    const frase = prompt("Introduce tu frase:");
    console.log(invierteFrase(frase));
}