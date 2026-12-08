"use strict" 
{
    /* Dados dos números, busca el mayor y el menor, o si son iguales */
    /* MOD: Si no son números o son iguales a 0, volver a pedir */
    let num1 = NaN;
    while (isNaN(num1) || num1 <= 0) {
        let input = prompt("Introduce un número ");
        num1 = parseInt(input);
        if (isNaN(num1) || num1 <= 0) {
            console.log("Entrada inválida.");
        }
    }

    let num2 = NaN;
    while (isNaN(num2) || num2 <= 0) {
        let input = prompt("Introduce otro número ");
        num2 = parseInt(input);
        if (isNaN(num2) || num2 <= 0) {
            console.log("Entrada inválida.");
        }
    }

    if (num2 > num1) {
        console.log(num2 + " > " + num1)
    } else if (num1 > num2) {
        console.log(num1 + " > " + num2)
    } else { console.log(num1 + " = " + num2) }
}