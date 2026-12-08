"use strict"
{
    /**
     * Programa una función que obtenga un numero aleatorio entre 501 y 600.
     * @returns Número aleatorio entre 501 y 600.
     */

    // 501 (suma) es el número inicial
    // 99 (multiplicación) es el número de valores posibles
    function numeroAleatorio() { return Math.floor(Math.random() * 99) + 501 }
    
    console.log(numeroAleatorio());
}