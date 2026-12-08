"use strict"
{
    let comment = document.createComment("This is a comment");
    comment.isConnected ? console.log("Connected") : console.log("Not connected");
    document.body.append(comment);

    let text = document.createTextNode("My text has been created");
    document.querySelector("p").textContent = text.textContent;

    let t2 = text.cloneNode(); // TRUE -> Clona lo que contiene, FALSE / VACÍO -> No lo clona
    document.body.append(t2.textContent = "Mi texto 2");

    let newDiv = document.createElement("div");
    newDiv.textContent = "Hola";
    let newDiv2 = newDiv; // Por referencia
    newDiv2.textContent = "adiós";

    let newImg = document.createElement("img");
    let newH1 = document.createElement("h1");
    let newH2 = document.createElement("h2");
    let newTextH2 = document.createTextNode("H2 text");
    newH2.append(newTextH2);
    document.body.append(newH2);
    newH2.text = "New H2 text";
    let br = document.createElement("br");
    newH2.append(br);
    newH2.append(document.createTextNode("General o Coronel"));

    /**
     * https://developer.mozilla.org/en-US/docs/Web/API/Element/append
     * append vs appendChild:
     * 1) append inserta un Node o un String (uno o varios a la vez, dados en un array)
     * 1) appendChild solo inserta Node (1 a la vez)
     * 2) append no devuelve nada
     * 2) y appendChild devuelve el Node insertado
     */

    /**
     * Node es la clase base para todos los objetos del documento, 
     * y HTMLElement hereda de Node para representar elementos HTML específicos. 
     * Esto significa que cada elemento HTML es un Node, pero no todos los Node 
     * son elementos HTML; un Node también puede ser un texto o un comentario. 
     * Esta relación permite que todos los elementos HTML hereden la funcionalidad 
     * de Node
     */
}