"use strict"
{
    /**
     * Programa una función para devolver la edad de una persona dada su 
     * fecha de nacimiento en este formato dd/mm/aaa.
     * @param {String} fechaNacimiento DD/MM/YYYY
     * @returns Diferencia en años + cadena
     */

    function calculaEdadPersona(fechaNacimiento) {
        const splitInput = fechaNacimiento.split("/")
        const date = new Date(splitInput[2], splitInput[1] - 1, splitInput[0]);
        
        return new Date().getUTCFullYear() - date.getUTCFullYear() + " años.";
    }

    let fechaNacimiento = prompt("Introduce tu fecha de nacimiento");
    console.log(calculaEdadPersona(fechaNacimiento));
}