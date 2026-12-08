"use strict"
{
    /**
     * Programa una función que dada una cadena de texto cuente el número de vocales y
     * consonantes, pe. miFuncion("Hola Mundo") devuelva Vocales: 4, Consonantes: 5
     * @param {String} cadena 
     * @returns Cantidad de vocales y consonantes
     */

    function cuentaLetras(cadena) {
        const regEx = new RegExp(/[A-uÁ-ú]/, "gi");
        let vocales = (cadena.match(regEx)).length;
        let consonantes = (cadena.replace(regEx, '').replaceAll(" ", "")).length;

        return "Vocales: " + vocales + " - Consonantes: " + consonantes;
    }

    console.log(cuentaLetras(prompt("Introduce tu frase")));
}