"use strict"
{
    /**
     * Programa una función para convertir grados Celsius a 
     * Fahrenheit y viceversa, pe.miFuncion(0,"C") devolverá 32°F
     */

    function convierteGrados(temp, type) {
        switch (type) {
            case "C":
                return (temp - 32) / 1.8;
            case "F":
                return (temp * 1.8) + 32;
            default:
                return "Elección inválida.";
        }
    }

    let temp = NaN;
    while (isNaN(temp) || temp <= 0) {
        let input = prompt("Introduce un número ");
        temp = parseInt(input);
        if (isNaN(temp) || temp <= 0) {
            console.log("Entrada inválida.");
        }
    }

    let type = prompt("¿A Celsius (Cº) o a Fahrenheit (Fº)?").toUpperCase();

    console.log(convierteGrados(temp, type));
}