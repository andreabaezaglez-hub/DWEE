"use strict"
{
    /**
     * getElementsByTagName
     * getElementsByClassName
     * getElementsByName
     * getElementsById
     * querySelector
     * querySelectorAll
     */

    let listasA = document.getElementsByTagName("a");
    for (let a of listasA) {
        console.log(a.href);
    }

    let listaUls = document.getElementsByClassName("cListaVehiculos");
    for (let ul of listaUls) {
        console.log(ul);
        console.log(ul.textContent);
    }

    let listas = document.getElementsByName("nLista");
    listas.forEach(element => {
        console.log(element);
        console.log(element.textContent)
    })

    let ul = document.getElementById("idAviones");
    console.log(ul);
    console.log(ul.textContent);

    let myCar = document.querySelector("#idCoches");
    console.log(myCar);

    let myCharacters = document.querySelector(".cListaPersonajes");
    console.log(myCharacters);

    let myP = document.querySelector("p");
    console.log(myP);

    let myCars = document.querySelectorAll(".cListaVehiculos");
    console.log(myCars);

    listaUls = document.querySelectorAll("ul");
    console.log(listaUls);

    listaUls = document.querySelectorAll('[name="nLista"]');
    console.log(listaUls);
}