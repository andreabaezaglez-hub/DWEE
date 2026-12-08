"use strict"
{
    /**
     * Programa una función que elimine cierto patrón de caracteres de un texto dado, pe. miFuncion("xyz1, xyz2, xyz3, xyz4 y xyz5", "xyz") devolverá "1, 2, 3, 4 y 5.
     */

    function quitaPatron(frase, patron) {
        return frase.replaceAll(patron, "");
    }

    const cadena = prompt("Introduce la cadena:");
    const patron = prompt("Introduce el patrón:");
    console.log(quitaPatron(cadena, patron));
}