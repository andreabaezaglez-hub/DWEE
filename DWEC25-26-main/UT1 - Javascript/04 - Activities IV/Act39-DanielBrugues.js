"use strict"
{
    /**
     * Programa una función que dado un array de elementos, elimine los duplicados, pe.e 
     * miFuncion (“x”,10,”x”,2,”10,10, true,true) devolverá [“x”,10,2,”10”,true]
     * @param {Array} array 
     * @returns Array sin duplicados
     */

    function filtraArray(array) {
        // return [...new Set(array)];
        return array.filter(function(item, pos) {
            return array.indexOf(item) == pos;
        })  
    }

    const vector = ["x", 10, "x", 2, "10", 10, true, true];
    console.log(filtraArray(vector));
}