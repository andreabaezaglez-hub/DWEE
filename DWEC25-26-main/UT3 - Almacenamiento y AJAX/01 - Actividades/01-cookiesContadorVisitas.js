"use strict"

    function getCookie(name) {
        const value = `; ${document.cookie}`;
        const parts = value.split(`; ${name}=`);
        if (parts.length === 2) return parts.pop().split(';').shift();
    }

    function setCookie (nombreCookie, valorCookie, diasExpiracion) {
        let fechaActual = new Date();
        fechaActual.setTime(fechaActual.getTime() + (diasExpiracion*7*60*60*1000)); // los días de expiración los pasa a milisegundos
        let expires = "expires="+fechaActual.toUTCString();
        let nuevaCookie = nombreCookie + "=" + valorCookie + ";" + expires + ";path=/";
        document.cookie = nuevaCookie;
    }

    let contadorVisitas = getCookie("visitas") ? parseInt(getCookie("visitas")) : 0
    function eliminarCookie() { return setCookie("visitas", null, 0) }

    document.addEventListener("DOMContentLoaded", () => {
        contadorVisitas += 1
        setCookie("visitas", contadorVisitas, 7);

        const h2 = document.createElement("h2");
        h2.textContent = `Visitas actuales: ${contadorVisitas}`;
        document.body.appendChild(h2)

        const botonMostrar = document.createElement("button");
        botonMostrar.textContent = "Mostrar cookie";
        botonMostrar.addEventListener("click", () => { console.log(getCookie("visitas")); })
        document.body.appendChild(botonMostrar);

        const botonEliminar = botonMostrar.cloneNode();
        botonEliminar.textContent = "Eliminar cookie";
        botonEliminar.addEventListener("click", () => { setCookie("visitas", 0, 7); })
        document.body.appendChild(botonEliminar);
    });