"use strict"

if (localStorage.getItem("foto") === null) {
    localStorage.setItem("nombre", "flores.jpg");
    fetch ("./flores.jpg")
    .then (function (response) { 
        let datos = response.blob();
        return datos;
    })
    .then (function (miBlob) {
        const imageUrl = URL.createObjectURL(miBlob)
        localStorage.setItem("foto", btoa(miBlob))
    })
}

const btn = document.createElement("button");
btn.textContent = "Mostrar imagen";
document.body.appendChild(btn);
btn.addEventListener("click", () => {
    const a = localStorage.getItem("foto");
    
    const img = document.createElement("img");
    img.src = URL.createObjectURL(atob(a));
    document.body.appendChild(img);
})