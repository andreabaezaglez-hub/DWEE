"use strict"

/** Crea un elemento de lista y le añade un número aleatorio entre 0 y 100 */
function addNumber() {
    const listaNums = document.body.querySelector("#listanums");
    const num = document.createElement("li");
    num.textContent = Math.round(Math.random() * 100 - 1);

    listaNums.append(num);
}

/** Elimina el último elemento de lista del listado */
function removeNumber() {
    const listaNums = document.body.querySelector("#listanums");
    if (listaNums.lastChild)
        listaNums.removeChild(listaNums.lastChild);
}