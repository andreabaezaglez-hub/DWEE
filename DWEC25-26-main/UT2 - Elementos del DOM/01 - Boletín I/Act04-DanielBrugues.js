"use strict"

// Referencias e inserciones
const button = document.createElement("button");
button.setAttribute("onclick", "reaparecerParrafos()");
button.textContent = "Reaparecer";
document.body.appendChild(button);

const p1 = document.createElement("p");
p1.textContent = "Párrafo";
p1.setAttribute("style", "color: transparent");
document.body.appendChild(p1);

const p2 = p1.cloneNode();
p2.textContent = "Párrafo";
document.body.appendChild(p2);

const p3 = p2.cloneNode();
p3.textContent = "Párrafo";
document.body.appendChild(p3);

// Eventos y funciones
const parrafos = document.body.querySelectorAll("p");
parrafos.forEach(element => {
    element.addEventListener("mouseleave", (e) => e.target.setAttribute("style", "color: transparent"));
    element.addEventListener("mouseover", (e) => e.target.removeAttribute("style")); 
    element.addEventListener("dblclick", (e) => e.target.remove());
});

function reaparecerParrafos() {
    parrafos.forEach(element => element.isConnected ? element.removeAttribute("style") : null);
};