"use strict"

let idInterval = -1;
let saludoIniciado = false;

/** 
 * Si el saludo no está ejecutándose, establece un intervalo 
 * que muestra una alerta repetida con ("¡Hola!") cada 5 segundos 
 */
function iniciarSaludos() {
    if (!saludoIniciado) {
        saludoIniciado = true;
        console.log("Saludo iniciado");

        idInterval = window.setInterval(() => {
            alert("¡Hola!");
        }, 5000)
    }
}

/** Si el saludo se está ejecutando, lo detiene. */
function pararSaludos() { 
    saludoIniciado = false;
    console.log("Saludo detenido");

    clearInterval(idInterval);
}

const buttonSalute = document.createElement("button");
buttonSalute.setAttribute("onclick", "iniciarSaludos()");
buttonSalute.textContent = "Comenzar saludos";
document.body.appendChild(buttonSalute);

const buttonFinish = document.createElement("button");
buttonFinish.setAttribute("onclick", "pararSaludos()");
buttonFinish.textContent = "Parar saludos";
document.body.appendChild(buttonFinish);