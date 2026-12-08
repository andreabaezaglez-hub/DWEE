"use strict"
{
    /**
     * Programa una función que cuente el número de caracteres 
     * de una cadena de texto, pe.miFunción("Hola Mundo") devolverá 10.
     */

    function cuentaCaracteres(frase) {
        return frase.length;
    }

    let input = prompt("Introduce una frase");
    console.log(cuentaCaracteres(input));
}