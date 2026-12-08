"use strict"
{
    // EJEMPLO 1
    let myCallback = () => alert ("Hola mundo");
    setTimeout(myCallback, 2000);

    // EJEMPLO 2
    let myArray = [ "Perro", "Gato", "Elefante" ];
    let f = function () { myArray.forEach(element => { console.log(element) }); }
    function modifyArray(array, callback) { 
        array.push("Jirafa"); 
        callback();
        array.push("Cebra");
    }

    modifyArray(myArray, f);

}