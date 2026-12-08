"use strict"
{
    /* Dada una hora en horas, minutos y segundos, indicar qué hora será pasado un segundo. */

    let hora = NaN;
    while (isNaN(hora) || (hora < 0 || hora > 23)) {
        let input = prompt("Introduce una hora ");
        hora = parseInt(input);
        if (isNaN(hora) || hora <= 0) {
            console.log("Entrada inválida.");
        }
    }

    let minutos = NaN;
    while (isNaN(minutos) || (minutos < 0 || minutos > 59)) {
        let input = prompt("Introduce unos minutos ");
        minutos = parseInt(input);
        if (isNaN(minutos) || (minutos < 0 || minutos > 59)) {
            console.log("Entrada inválida.");
        }
    }

    let segundos = NaN;
    while (isNaN(segundos) || (segundos < 0 || segundos > 59)) {
        let input = prompt("Introduce los segundos ");
        segundos = parseInt(input);
        if (isNaN(segundos) || (segundos < 0 || segundos > 59)) {
            console.log("Entrada inválida.");
        }
    }

    console.log("Anteriormente, la hora era: " + hora + ":" + minutos + ":" + segundos)

    segundos += 1;
    if (segundos >= 60) { 
        segundos = "00";

        if (segundos >= "00" && minutos == 59) {
            minutos = "00"
    
            if (minutos >= "00" && hora == 23) { hora = "00" }
        }
    }

    console.log("Tras un segundo, la hora es: " + hora + ":" + minutos + ":" + segundos)
}