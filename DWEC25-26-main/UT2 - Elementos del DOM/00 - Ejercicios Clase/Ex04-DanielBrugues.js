"use strict"

let number = parseInt(prompt("Input a number:"));

const ul = document.createElement("ul");
document.body.appendChild(ul);
for (let index = 0; index < number; index++) {
    const li = document.createElement("li");
    li.textContent = Math.floor(Math.random() * 15 + 1);
    li.setAttribute("style", "font-weight: bold");

    ul.appendChild(li);
}