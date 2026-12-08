"use strict"
{
    /**
     * Programa una función que valide si una palabra o frase dada, es un palíndromo (que se lee igual en un sentido que en otro), pe. mifuncion("Salas") devolverá true.
     */

    function esPalindromo(cadena) {
        const str = cadena.toLowerCase();
        return str == str.split("").reverse().join().replaceAll(",", "") ? true : false;
    } 

    const cadena = prompt("Introduce tu cadena:");
    console.log(esPalindromo(cadena));
}