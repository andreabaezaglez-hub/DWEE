"use strict"
{
    /**
     * Programa una función que dada una fecha válida determine cuantos años han pasado hasta
     * el día de hoy, pe. miFuncion(new Date(1984,4,23)) o miFuncion (“01/12/2010”)
     * @param {Date} fecha DD/MM/YYYY
     * @returns Diferencia en años con cadena
     */

    function calculaDiferenciaAnos(fecha) {
        const splitInput = fecha.split("/")
        const date = new Date(splitInput[2], splitInput[1] - 1, splitInput[0]);
        
        return new Date().getUTCFullYear() - date.getUTCFullYear() + " años han pasado.";
    }

    let fecha = prompt("Introduce la fecha deseada");
    console.log(calculaDiferenciaAnos(fecha));
}