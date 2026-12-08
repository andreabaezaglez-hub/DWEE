"use strict"

let listadoTareas = localStorage.getItem("tareas") ? JSON.parse(localStorage.getItem("tareas")) : {
    prioridadAlta: [],
    prioridadMedia: [],
    prioridadBaja: [],
}

// ----------

const textoTarea = document.querySelector("#textoTarea");

const listadoPrioridades = document.querySelector("#prioridadTarea");
let prioridadEscogida = null;
listadoPrioridades.addEventListener("change", () => {
    prioridadEscogida = document.querySelector('input[type = radio]:checked').value;
});

const botonSubida = document.querySelector("#subirTarea");
botonSubida.addEventListener("click", () => {
    if (textoTarea.value.length >= 3 && prioridadEscogida !== null) {
        switch (prioridadEscogida) {
            case "alta":
                listadoTareas.prioridadAlta.push(textoTarea.value);
                break;
            case "media":
                listadoTareas.prioridadMedia.push(textoTarea.value);
                break;
            case "baja":
                listadoTareas.prioridadBaja.push(textoTarea.value);
                break;
        }
        
        localStorage.setItem("tareas", JSON.stringify(listadoTareas));
        location.reload();
    }
});

// ----------

if (listadoTareas.prioridadAlta.length > 0) {
    let cabecera = document.createElement("h3");
    cabecera.textContent = "Prioridad Alta";
    document.body.appendChild(cabecera);

    let listaContenedor = document.createElement("ul");
    listadoTareas.prioridadAlta.forEach(element => {
        const li = document.createElement("li");
        li.textContent = element;
        listaContenedor.appendChild(li);
    });
    cabecera.insertAdjacentElement("afterend", listaContenedor);
}


if (listadoTareas.prioridadMedia.length > 0) {
    let cabecera = document.createElement("h3");
    cabecera.textContent = "Prioridad Media";
    document.body.appendChild(cabecera);

    let listaContenedor = document.createElement("ul");
    listadoTareas.prioridadMedia.forEach(element => {
        const li = document.createElement("li");
        li.textContent = element;
        listaContenedor.appendChild(li);
    });
    cabecera.insertAdjacentElement("afterend", listaContenedor);
}

if (listadoTareas.prioridadBaja.length > 0) {
    let cabecera = document.createElement("h3");
    cabecera.textContent = "Prioridad Baja";
    document.body.appendChild(cabecera);

    let listaContenedor = document.createElement("ul");
    listadoTareas.prioridadMedia.forEach(element => {
        const li = document.createElement("li");
        li.textContent = element;
        listaContenedor.appendChild(li);
    });
    cabecera.insertAdjacentElement("afterend", listaContenedor);
}