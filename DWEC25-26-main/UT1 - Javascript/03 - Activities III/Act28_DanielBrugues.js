"use strict"
{
    /**
     * En un vector de cadenas, indicar:
     *  a. La cadena más corta.
     *  b. La cadena más larga.
     *  c. La cadena con más letras ‘a’.
     *  d. Cuántas cadenas hay que tengan la ‘b’ y cuáles son.
     */

    const vector = [
        "cadena",
        "larga",
        "cortado",
        "barcelona",
        "bebidas",
        "cabeza",
        "caballero",
        "murcielago",
        "barotrauma",
        "burocracia",
        "balaclava",
    ];

    // A. La cadena más corta.
    console.log("A. Cadena más corta: " + vector.sort((a, b) => a.length - b.length)[0]);

    // B. La cadena más larga.
    console.log("B. Cadena más larga: " + vector.sort((a, b) => b.length - a.length)[0]);

    // C. La cadena con más letras 'a'.
    let cadenaConMasAs = undefined;
    vector.map(function(cadena) {
        const regEx = new RegExp(/a/, "g");
        if (cadenaConMasAs == undefined || cadena.match(regEx).length > cadenaConMasAs.match(regEx).length) {
            cadenaConMasAs = cadena;
        }
    });
    console.log("C. Cadena con más 'A': " + cadenaConMasAs);

    // D. Cuántas cadenas hay que tengan la 'b' y cuáles son.
    let cantidadCadenasConB = 0;
    let listadoCadenasConB = [];
    vector.map(function(cadena) {
        const regEx = new RegExp(/b/);
        if (regEx.test(cadena)) {
            listadoCadenasConB.push(cadena);
            cantidadCadenasConB += 1;
        }
    });
    console.log("D. Cantidad de cadenas con B: " + cantidadCadenasConB);
    console.log(listadoCadenasConB);
}