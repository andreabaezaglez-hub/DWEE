"use strict"

/**
 * Compruueba que el DNI (o NIF) cumpla con los patrones válidos,
 * cambiando el color del campo de texto y mostrando las alertas perminentees.
 * @param {Element} campo 
 * @param {String} dni 
 * @param {Boolean} botonPulsado 
 */
function validarDNI(campo, dni, botonPulsado) {
    const regexDNI = new RegExp(/^[0-9]{8}[A-Z]{1}$/);
    const regexNIF = new RegExp(/^[A-Z]{1}[0-9]{7}[A-Z]{1}$/);

    if (regexDNI.test(dni) || regexNIF.test(dni))
        campo.setAttribute("style", "color: green;");
    else {
        campo.setAttribute("style", "color: red;");
        botonPulsado ? alert("El DNI no es correcto."): null;
    }
}

const dniField = document.querySelector("input#dniField");
dniField.addEventListener("focusout", (e) => validarDNI(dniField, dniField.value, false));

const inputField = document.querySelector("input#submitBtn");
inputField.addEventListener("click", (e) => validarDNI(dniField, dniField.value, true));