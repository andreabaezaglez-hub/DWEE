"use strict"
{
    /** Programa una función para saber la edad de una persona, sabiendo la fecha de nacimiento. */
    
    function calculaEdad(fechaNacimiento) {
        let datos = fechaNacimiento.split("/");

        if (String(Date.parse(datos[2], datos[1], datos[0])) != "NaN") {
            let fechaDiferencia = new Date(Date.now() - new Date(datos[2], datos[1], datos[0]))
            return Math.abs(fechaDiferencia.getUTCFullYear() - 1970) + " años."; 
        } else { return "Formato inválido."; }
    }

    let fechaNacimiento;
    while (true) {
        fechaNacimiento = prompt("Introduce tu fecha de nacimiento (DD/MM/YYYY)");

        let datos = fechaNacimiento.split("/");
        if (String(Date.parse(datos[2], datos[1], datos[0])) != "NaN") { break; }
    }

    console.log(calculaEdad(fechaNacimiento));
}