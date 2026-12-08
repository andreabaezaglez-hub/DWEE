"use strict"

const p = document.createElement("p");
document.body.appendChild(p);
window.addEventListener("mousemove", (e) => p.textContent = "X: " + e.clientX + " - Y: " + e.clientY);