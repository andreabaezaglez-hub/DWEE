"use strict"
{
    // CONSTANTES
    console.log(Math.E);
    console.log(Math.PI);
    console.log(Math.LN2);
    console.log(Math.LN10);
    console.log(Math.LOG2E);
    console.log(Math.LOG10E);
    
    // FUNCIONES
    const f = 17.6;
    console.log(Math.floor(f)); // Truncar inferior
    console.log(Math.ceil(f)); // Truncar superior
    console.log(Math.round(f)); // Redondeo

    // OPERACIONES MATEMÁTICAS
    console.log(Math.abs(f)); // Valor absoluto
    console.log(Math.min(40, 30)); // Valor menor
    console.log(Math.max(40, 30)); // Valor mayor
    console.log(Math.pow(2, 2)); // Elevar número a
    console.log(Math.random()); // Aleatorio entre 0 y 1
    console.log(Math.sqrt(f)); // Raíz cuadrada de

    // NÚMEROS ALEATORIOS
    console.log(Math.random() * 10); // Aleatorio entre 0 y 10
    console.log(Math.random() * (100 - 10) + 10); // Aleatorio entre 10 y 100
    console.log(Math.floor(Math.random() * (100 - 10) + 10)); // Lo superior, sin decimales
    console.log(Math.round(Math.random() * 10)); // Entre 0 y 10
    console.log(Math.floor(Math.random() * 10)); // Entre 0 y 9
    console.log(Math.ceil(Math.random() * 10)); // Entre 1 y 10
    console.log(Math.round(Math.random() * (60 - 20) + 20)); // Entre 20 y 60
}