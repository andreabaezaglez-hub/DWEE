"use strict"
{
    /**
     * En un vector de números, indicar:
     *  a. El número de elementos del vector.
     *  b. Cuántos son pares y cuántos impares y cuáles son.
     *  c. La suma de todos los números negativos.
     *  d. El producto de todos los números positivos.
     *  e. Cuántos son primos y cuáles son.
     *  f. Los números que ocupan las posiciones pares del vector.  
     *  g. El número mayor.
     *  h. El número menor.
     *  i. La media de todos los números, los números que están por encima y los que están por debajo.
     *  j. El vector ordenado de mayor a menos y viceversa.
     *  k. Buscar un valor introducido por el usuario e indicar si existe o no.
     */

    const vector = [];
    for (let i = -10; i <= 10; i++) { vector.push(i); }

    let numero = NaN;
    while (isNaN(numero) || numero <= 0) {
        let input = prompt("Introduce un número a buscar");
        numero = parseInt(input);
        if (isNaN(numero) || numero <= 0) {
            console.log("Entrada inválida.");
        }
    }

    // ---

    // A. El número de elementos del vector.
    console.log("A. Número de elementos: " + vector.length); // Muestra cantidad de elementos

    // B. Cuántos son pares y cuántos impares y cuáles son.
    let pares = 0, impares = 0;
    vector.map((n) => n % 2 == 0 ? pares++ : impares++);
    console.log("B. " + pares + " pares, " + impares + " impares.");

    // C. La suma de todos los números negativos.
    let sumaDeNegativos = 0;
    vector.map((n) => n < 0 ? sumaDeNegativos += n : 0);
    console.log("C. Suma de negativos: " + sumaDeNegativos);

    // D. El producto de todos los números positivos.
    let productoDePositivos = 1;
    vector.map((n) => n > 0 ? productoDePositivos *= n : 0);
    console.log("D. Producto de positivos: " + productoDePositivos);

    // E. Cuántos son primos y cuáles son.
    let listaPrimos = vector.filter((number) => {
        if (number >= 2) {
            for (var i = 2; i <= Math.sqrt(number); i++) {
                if (number % i === 0) return false;
            }
            return true;
        } else { return false; }
    });
    console.log("E. Cantidad de primos: " + listaPrimos.length);
    console.log(listaPrimos);

    // F. Los números que ocupan las posiciones pares del vector.
    let posicionDePares = [];
    vector.map(function(number, index) { number % 2 == 0 ? posicionDePares.push(index) : 0 });
    console.log("F. Posición de pares:");
    console.log(posicionDePares);

    // G. + H. El número mayor y el número menor.
    console.log("G. Número mayor: " + vector.sort((a, b) => b - a)[0]);
    console.log("H. Número menor: " + vector.sort((a, b) => a - b)[0]);

    // I. La media de todos los números, los números que están por encima y los que están por debajo.
    let mediaNumeros = 0;
    vector.map((n) => mediaNumeros += n);
    console.log("I. Media de todos los números: " + (mediaNumeros / vector.length));

    // J. (1) El vector ordenado de menor a mayor.
    console.log("J. Vector de menor a mayor:");
    console.log(vector.sort((a, b) => a - b))

    // J. (2) El vector ordenado de mayor a menor.
    console.log("J. Vector de mayor a menor:");
    console.log(vector.sort((a, b) => b - a));

    // K. Buscar un valor introducido por el usuario e indicar si existe o no.
    let existeValorSolicitado = false;
    vector.map((n) => n  == numero ? existeValorSolicitado = true : 0);
    console.log("K. ¿Existe el número " + numero + "? " + (existeValorSolicitado ? "Sí" : "No"));
}