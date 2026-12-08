"use strict"
{
    /**
     * Programa una función que valide que un texto sea un nombre válido, p.e. miFuncion (“Javier 
     * Ferrer”) devolverá verdadero. NOTA: No puede haber números ni caracteres especiales como ¡ o ¿
     * @param {String} nombre 
     * @returns Verdadero si el nombre es válido, falso en caso contrario
     */

    function validarNombre(nombre) {
        const regex = new RegExp(/^[A-zÀ-úÑñ\s]*$/, "g");
        return nombre.length >= 3 && regex.test(nombre);
    }

    let nombre = prompt("Introduce tu nombre");
    console.log(validarNombre(nombre))
}