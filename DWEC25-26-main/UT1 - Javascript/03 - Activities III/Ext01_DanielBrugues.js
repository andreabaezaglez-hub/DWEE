"use strict"
{
    function extraeNumeros(cadena) {
        return cadena.match(/[0-9]+/g);
    }

    const cadena = prompt("Introduce tu frase");

    console.log(extraeNumeros(cadena));
}