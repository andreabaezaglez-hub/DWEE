"use strict"
{
    /** Programa una función para convertir números de base binaria a decimal y viceversa, pe. miFuncion(100,2) devolverá 4 base 10 */

    function conversor(numero, base) {
        let resultado = undefined;

        if (base == 2) { // A decimal
            let numeroInvertido = String(numero).split("").reverse().join().replaceAll(",", "");
            let sumaTotal = 0;

            let multiplicador = 1;
            for (let i = 0; i < numeroInvertido.length; i++) {
                sumaTotal += Number(numeroInvertido.charAt(i)) * multiplicador;
                multiplicador *= 2;
            }

            resultado = sumaTotal + " base 10";
        } else if (base == 10) { // A binario
            resultado = Number(numero).toString(2) + " base 2";
        }

        return resultado;
    }

    let numero = NaN;
    while (isNaN(numero) || numero <= 0) {
        let input = prompt("Introduce un número ");
        numero = parseInt(input);
        if (isNaN(numero) || numero <= 0) {
            console.log("Entrada inválida.");
        }
    }

    let base = NaN;
    while (isNaN(base) || base <= 0) {
        let input = prompt("Introduce la base del número ");
        base = parseInt(input);
        if (isNaN(base) || base <= 0) {
            console.log("Entrada inválida.");
        }
    }

    console.log(conversor(numero, base));
}