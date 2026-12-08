"use strict"
{
    /**
     * Comprueba que una cadena empieza con las letras “m” o “d” y además termina con 
     * las letras “a” o “o”. Realiza el ejercicio con funciones de cadena y con expresiones regulares.
     */

    function comprobadorFunciones(cadena) {
        cadena = cadena.toLowerCase();
        return (cadena.startsWith('m') || cadena.startsWith('d')) && (cadena.endsWith('a') || cadena.endsWith('o')) ? true : false;
    }

    function comprobadorRegEx(cadena) {
        const regex = /^[md].*[ao]$/i;
        return regex.test(cadena);
    }

    const cadena = prompt("Introduce tu frase");

    console.log(comprobadorFunciones(cadena) ? "Cumple con la condición" : "No cumple con la condición");
    console.log(comprobadorRegEx(cadena) ? "Cumple con la condición" : "No cumple con la condición");
}