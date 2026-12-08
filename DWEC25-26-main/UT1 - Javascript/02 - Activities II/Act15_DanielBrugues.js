"use strict"
{
    /**
     * Indica si un NIF es válido o no.
     */

    const dni = prompt("Introduce tu DNI");

    const regex = /[0-9]{8}[A-Z]/;
    if (regex.test(dni)) { console.log("DNI válido"); }
    else { console.log("DNI inválido."); }
}