"use strict"
{
    /**
     * Programa una función para contar el número de veces que se repite una 
     * palabra en un texto largo, pe. miFuncion("hola mundo adios mundo", "mundo") devolverá 2.
     */

    function buscaPalabras(frase, palabra) {
        return frase.match(new RegExp(`${palabra}`, "g")).length
    } 

    const frase = prompt("Introduce tu frase:");
    const palabra = prompt("Introduce la palabra a buscar:");

    console.log(buscaPalabras(frase, palabra));
}