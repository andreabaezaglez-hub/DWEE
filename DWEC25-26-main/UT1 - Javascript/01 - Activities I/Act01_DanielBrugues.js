"use strict" 
{
    /* Dados dos números, busca el mayor y el menor, o si son iguales */
    const num1 = prompt("Introduce un número");
    const num2 = prompt("Introduce otro número");

    if (num2 > num1) {
        console.log(num2 + " > " + num1)
    } else if (num1 > num2) {
        console.log(num1 + " > " + num2)
    } else { console.log(num1 + " = " + num2) }
}