"use strict"
{
    // FORMAS DE DECLARAR UN ARRAY
    let myArray = [];
    myArray[0] = 10;
    myArray[1] = 20;
    myArray[2] = "Martínez";
    console.log(myArray);

    let myArray2 = new Array();
    myArray2[0] = 30;
    myArray2[1] = "30";

    let myArray3 = ["gamusino", "up", "globo"];
    console.log(myArray3.length);


    // CLONADO DE UN ARRAY
    let myArray4 = [...myArray, ...myArray2, ...myArray3];
    console.log(myArray4);


    // ARRAYS BIDIMENSIONALES
    // Forma 1:
    let myArrayBi = new Array();
    myArrayBi[0] = [1, 2, 3, 4, 5];
    myArrayBi[1] = [2, 3, 4, 5, 6];
    myArrayBi[2] = [3, 4, 5, 6, 7];
    myArrayBi[2][4] = "A";

    // Forma 2:
    let numFilas = 2;
    let numColumnas = 3;
    let myArrayBi2 = new Array(numFilas);
    for (let i = 0; i < numFilas; i++) {
        myArrayBi2[i] = new Array(numColumnas);        
    }
    console.log(myArrayBi2);
    for (let i = 0; i < numFilas; i++) {
        for (let j = 0; j < numColumnas; j++) {
            myArrayBi2[i][j] = 0;
        }
    }
    console.log(myArrayBi2);

    // Forma 3:
    let myArrayBi3 = Array.from(Array(2), () => new Array(3));
        console.log(myArrayBi3);
    for (let i = 0; i < numFilas; i++) {
        for (let j = 0; j < numColumnas; j++) {
            myArrayBi3[i][j] = 0;
        }
    }
    console.log(myArrayBi3);

    // Forma 4:
    let myArrayBi4 = new Array(5).fill().map(() => new Array(4));


    // OPERACIONES CON ARRAYS
    // Join (Junta elementos a cadena)
    const elements = ["fire", "air", "water"];
    let str = elements.join(); // Por defecto, ","
    console.log(str);

    // Split (Separa elementos a array)
    const strNumbers = "1,2,3,4,5,6,7,8,9";
    const myArrayNumbers = strNumbers.split(",");
    console.log(myArrayNumbers);

    // Push (Añade al final)
    elements.push("earth");
    console.log(elements);

    // Pop (Quita del final)
    elements.pop();

    // Shift (Quita del principio)
    elements.shift();

    // Reverse (Invierte el orden de array)
    const reversedElements = [...elements.reverse()];
    console.log(reversedElements);

    // Sort (Ordena según patrón)
    let myNumbers = [100, 5, 15, 1, 99];
    myNumbers.sort();
    console.log(myNumbers);
    myNumbers.sort((a, b) => a - b);
    console.log(myNumbers);

    // Slice (Extrae elementos desde una posición [incluso hasta una final - 1])
    let nombres = ["Rita", "Manuel", "Miguel", "Ana", "Vanesa"];
    console.log(nombres.slice(1, 3));
    console.log(nombres.slice(-2));

    // Filter (Crea un array con los elementos filtrados)
    let users = [
        { name: "John", age: 34 },
        { name: "Amy", age: 20 },
        { name: "Thomas", age: 10 },
    ];
    console.log(users.filter((user) => user.age > 15));

    // Find (Devuelve el 1º elemento que cumpla con la condición)
    console.log(users.find((user) => user.name.match(/A[a-z]*/)));

    // Some (Comprueba si al menos un elemento cumple la condición)
    let hasUser = users.some((user) => user.age === 10);
    hasUser ? console.log("PO ZI") : console.log("PO NO");

    // FindIndex (Devuelve el índice del primer elemento del array coincidente)
    console.log(users.findIndex((user) => user.name === "Thomas"));

    // Concat (Concatena arrays, copiando por valor)
    const arrayOne = [1, 2, 3];
    const arrayTwo = [4, 5, 6];
    console.log(arrayOne.concat(arrayTwo));

    // Reduce (acumulador, valorActual) [opcionalmente, se puede añadir un valor inicial]
    let numbers = [1, 2, 3, 4, 5];
    let suma = numbers.reduce((acumulador, valorActual) => acumulador + valorActual, 0);
    console.log("La suma de todos los valores es: " + suma);

    let arrayBidimensional = [[0, 1], [2, 3], [4, 5]]; // => [0, 1, 2, 3, 4, 5];
    let arrayCompleto = arrayBidimensional.reduce((acumulador, valorActual) => acumulador.concat(valorActual));
    console.log(arrayCompleto);

    // Includes (Comprueba si contiene el elemento o no)
    const motos = ["Yamaha", "Ducatti", "Kawasaki"];
    console.log(motos.includes("Vespa")); // Falso

    
    /*
     * ITERAR SOBRE UN ARRAY
     * > For
     * > ForEach
     * > Map
     * > ForOf
     */

    let vector = [1, 2, "A", "F", -1, 2.4];

    // FOR
    for (let i = 0; i < vector.length; i++) {
        console.log(vector[i]);        
    }

    // FOR EACH => Sin retorno
    vector.forEach((elem) => console.log(elem));
    vector.forEach((elem, index) => console.log(index + ": " + elem));

    // MAP => Retorna un array
    vector.map((elem) => console.log(elem));
    vector.map((elem, index) => console.log(index + ": " + elem));

    let arrayEdades = users.map((user) => user.age);
    let sumaEdades = arrayEdades.reduce((acumulador, valor) => acumulador + valor, 0);
    console.log("La suma de las edades de los usuarios es " + sumaEdades + ".");

    let fullUsers = users.map((user) => {
        return {
            ...user,
            city: "Jalisco",
        };
    });
    console.log(fullUsers);

    // FOR OF
    for (const element of vector) { console.log(element); }
}