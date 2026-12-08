"use strict"

let contadorVisitasLocal = localStorage.getItem("visitas") ? parseInt(localStorage.getItem("visitas")) : 0;
let contadorVisitasSession = sessionStorage.getItem("visitas") ? parseInt(sessionStorage.getItem("visitas")) : 0;

document.addEventListener("DOMContentLoaded", () => {
    localStorage.setItem("visitas", contadorVisitasLocal + 1);
    sessionStorage.setItem("visitas", contadorVisitasSession + 1);

    // ----------

    let h2 = document.createElement("h2");
    h2.textContent = `Visitas actuales (LS): ${localStorage.getItem("visitas")}`;
    document.body.appendChild(h2)

    let botonMostrar = document.createElement("button");
    botonMostrar.textContent = "Mostrar visitas (localStorage)";
    botonMostrar.addEventListener("click", () => { console.log(localStorage.getItem("visitas")); })
    document.body.appendChild(botonMostrar);

    let botonEliminar = botonMostrar.cloneNode();
    botonEliminar.textContent = "Eliminar visitas (localStorage)";
    botonEliminar.addEventListener("click", () => {
        localStorage.removeItem("visitas");
        location.reload();
    })
    document.body.appendChild(botonEliminar);

    // ----------

    h2 = document.createElement("h2");
    h2.textContent = `Visitas actuales (SS): ${sessionStorage.getItem("visitas")}`;
    document.body.appendChild(h2)

    botonMostrar = document.createElement("button");
    botonMostrar.textContent = "Mostrar visitas (sessionStorage)";
    botonMostrar.addEventListener("click", () => { console.log(sessionStorage.getItem("visitas")); })
    document.body.appendChild(botonMostrar);

    botonEliminar = botonMostrar.cloneNode();
    botonEliminar.textContent = "Eliminar visitas (sessionStorage)";
    botonEliminar.addEventListener("click", () => {
        sessionStorage.removeItem("visitas");
        location.reload();
    })
    document.body.appendChild(botonEliminar);
});