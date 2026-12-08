"use strict"
{
    /**
     * Programa una función que dada una String te devuelva un Array de textos separados 
     * por cierto carácter, pe. miFuncion('hola que tal', ' ') devolverá ['hola', 'que', 'tal']
     */

    function separaFrase(frase, caracter) {
        return frase.split(caracter);
    }

    let frase = prompt("Introduce tu frase");
    let caracter = prompt("Introduce tu carácter separador");

    console.log(separaFrase(frase, caracter))
}