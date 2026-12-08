"use strict"

let number = -1;
while (number < 1 || number > 10) 
    number = parseInt(prompt("Choose a number between 1 and 10"));

for (let index = 0; index < number; index++) {
    const headerType2 = document.createElement("h2");

    const p = document.createElement("p");
    p.textContent = "Daniel Brugués - " + Math.floor(Math.random() * 10 + 1);
    p.setAttribute("style", "font-weight: bold; font-style: italic");

    document.body.appendChild(headerType2);
    headerType2.appendChild(p);
}