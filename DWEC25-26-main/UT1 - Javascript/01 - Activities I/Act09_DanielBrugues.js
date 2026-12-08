"use strict"
{
    /**
     * Realizar una pequeña calculadora, donde el programa solicite dos números y una operación
     * aritmética simple (+,-,*,/). El programa debe validar que los datos introducidos por el usuario
     * son correctos. Si no lo son, solicitarlos de nuevo, si lo son, mostrar el resultado.
     */

    let allVarsGood = false;
    while (!allVarsGood) {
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
    
        let op = null;
        while (op != "+" || op != "-" || op != "*" || op != "/") {
            op = prompt("Introduce la operación");
        }

        allVarsGood = true
    }

    switch (op) {
        case '+':
            console.log(num1 + " + " + num2 + " = " + (num1 + num2))
            break;
        case '-':
            console.log(num1 + " - " + num2 + " = " + (num1 - num2))
            break;
        case '*':
            console.log(num1 + " * " + num2 + " = " + (num1 * num2))
            break;
        case '/':
            console.log(num1 + " / " + num2 + " = " + (num1 / num2))
            break;
    }
}