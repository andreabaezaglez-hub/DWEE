"use strict"
{
    console.log(new Date()); // Muestra la fecha completa
    console.log(new Date("1979/05/30 14:30:15")); // Muestra la fecha introducida
    console.log(new Date(1979, 4, 30, 14, 30, 15));
    console.log(new Date(2020, 2, 18));
    console.log(new Date("1976/05/30"));


    // Métodos GET
    let date = new Date("2010/01/30 15:30.10:999");
    
    date.getDay(); // Día de la semana
    date.getDate(); // Día del mes
    date.getMonth(); // Mes
    date.getYear(); // Año (dos dígitos)
    date.getFullYear(); // Año completo
    date.getHours();
    date.getMinutes();
    date.getSeconds();
    date.getMilliseconds();
    date.getTimezoneOffset(); // 0 - 1h = -60 minutos
    date.getTime(); // Milisegundos desde enero de 1970


    // Métodos SET
    date.setMonth();
    date.setDate();
    date.setFullYear();
    date.setHours();
    date.setMinutes();
    date.setSeconds();


    console.log(date.toDateString()); // Devuelve la fecha como cadena
    console.log(date.toLocaleDateString()); // Deuelve la fecha al formato local
}