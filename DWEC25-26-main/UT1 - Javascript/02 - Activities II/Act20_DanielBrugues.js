"use strict"
{
    /**
     * Programa una función que repita un texto X veces, pe. 
     * miFuncion('Hola Mundo', 3) devolverá Hola Mundo Hola Mundo Hola Mundo.
     */

    function repiteTexto(frase, vecesARepetir) {
        for (let index = 0; index < vecesARepetir; index++) {
            console.log(frase);            
        }
    }

    let frase = prompt("Introduce tu frase");

    let vecesARepetir = NaN;
    while (isNaN(vecesARepetir) || vecesARepetir <= 0) {
        let input = prompt("¿Cuántas veces quieres que se repita la frase?");
        vecesARepetir = parseInt(input);
        if (isNaN(vecesARepetir) || vecesARepetir <= 0) {
            console.log("Entrada inválida.");
        }
    }

    repiteTexto(frase, vecesARepetir)
}