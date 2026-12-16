"use strict";

{
    let miH2 = document.createElement("h2");

    let usuario = localStorage.getItem("nombreUsuario");

    if (usuario !== null) {

        miH2.textContent = "¡Bienvenido de nuevo, " + usuario + "!";

    } else {

        miH2.textContent = "No estás identificado.";

        let nombre = prompt("Introduce tu nombre de usuario:");

        if (nombre !== null && nombre.trim() !== "") {

            localStorage.setItem("nombreUsuario", nombre);

            miH2.textContent = "¡Bienvenido de nuevo, " + nombre + "!";

        } else {

            miH2.textContent = "No te has identificado.";
        }
    }

    document.body.append(miH2);

    let boton = document.createElement("button");

    boton.textContent = "Eliminar usuario";

    boton.addEventListener("click", () => {

        localStorage.removeItem("nombreUsuario");

        location.reload();

    });

    document.body.append(boton);
}