"use strict"

const h1 = document.createElement("h1");
h1.textContent = "Cabecera H1";
document.body.appendChild(h1);

const h4 = document.createElement("h4");
h4.textContent = "Cabecera H4";
h1.appendChild(h4);

const div = document.createElement("div");
div.style = "background-color: cyan;";
h4.appendChild(div);

const p1 = document.createElement("p");
p1.textContent = "Paragraph 1";
const p2 = p1.cloneNode();
p2.textContent = "Paragraph 2";
const img = document.createElement("img");
img.src = "https://w7.pngwing.com/pngs/961/976/png-transparent-moodle-android-educational-icon-thumbnail.png";

div.appendChild(p1);
div.appendChild(p2);
div.appendChild(img);
