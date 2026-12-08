"use strict"
{
    /**
     * Programa una función para saber la edad de una persona, sabiendo la fecha de nacimiento.
     * @param {Date} fechaNacimiento DD/MM/YYYY
     * @returns Diferencia en años con cadena
     */

    function calculaEdadPersona(fechaNacimiento) {
        const splitInput = fechaNacimiento.split("/")
        const date = new Date(splitInput[2], splitInput[1] - 1, splitInput[0]);
        
        return 2025 - new Date(new Date() - date).getFullYear() + " años.";
    }

    let fechaNacimiento = prompt("Introduce tu fecha de nacimiento");
    console.log(calculaEdadPersona(fechaNacimiento));
}