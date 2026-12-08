"use strict"

window.addEventListener("dblclick", (e) => {
    document.body.setAttribute("style", `background-color: rgb(${Math.floor(Math.random() * 256)}, ${Math.floor(Math.random() * 256)}, ${Math.floor(Math.random() * 256)})`);
});