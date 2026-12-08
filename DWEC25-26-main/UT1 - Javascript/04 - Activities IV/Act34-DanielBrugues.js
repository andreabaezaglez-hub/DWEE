"use strict"
{
    /**
     * Programa una función que valide que un texto sea un email válido, p.e. miFuncion
     * (“javier.ferrer@iesmartinezm.es”) devolverá verdadero. NOTA: caracteres, números, 
     * puntos, guión alto y bajo+@+caracteres, números+.+al menos dos caracteres.
     * @param {String} email 
     * @returns Verdadero si el email es válido, falso en caso contrario.
     */

    function validarEmail(email) {
        const regex = new RegExp(/^[a-z0-9.]+(@)[a-z]+(.)[a-z]{2,3}$/);
        return email.length >= 2 && regex.test(email);
    }

    let email = prompt("Introduce tu email");
    console.log(validarEmail(email));
}