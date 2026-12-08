"use strict"

let input = Number(prompt("How many paragraphs do you want to create? (0-10)"));
if (String(input) !== "NaN" && (input >= 0 && input <= 10)) {
    for (let index = 0; index < input; index++) {
        const p = document.createElement("p");
        p.textContent = "Párrafo " + Math.round(Math.random() * 10);
        document.body.appendChild(p);
    }
}