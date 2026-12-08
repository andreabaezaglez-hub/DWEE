"use strict"

const paperPNG = document.querySelector("img#paper");
const trashPNG = document.querySelector("img#trash");
trashPNG.addEventListener("dragover", (e) => e.preventDefault());
trashPNG.addEventListener("drop", (e) => {    
    document.body.removeChild(paperPNG);
    trashPNG.setAttribute("src", "https://www.nicepng.com/png/full/219-2196599_classroom-clipart-garbage-open-trash-can-clip-art.png");
    trashPNG.setAttribute("style", trashPNG.getAttribute("style") + " margin-left: 25px;");
});