"use strict"
{
    let newDiv = document.createElement("div");
    newDiv.id = "id1";
    newDiv.style = "color: red";
    newDiv.className = "cDiv1";
    newDiv.className = "cDiv2";
    newDiv.classList.add("cDiv3");
    console.log(newDiv);
    document.body.append(newDiv);

    let newP = document.createElement("p");

    // Atributos de un elemento HTML
    /**
     * setAttribute (String attr, valor) : añade o cambiar el valor del atributo
     * boolean hasAttribute (String attr) : Indica si el Element tiene el atributo sttr
     * boolean hasAttributes () : indica si el Element tiene atributos HTML o no
     * Array getAttributeNames () : devuelve un array de String con los atributos del Element
     * String getAttribute (String attr)
     * removeAttribute (String attr)
     * 
     * Node getAttributeNode (String attr) : igual que getAttribute pero devuelve el Node
     * Node removeAttributeNode (String attr) : igual que removeAttribute pero devuelve el Node borrado
     * Node setAttributeNode (String attr, valor) : igual que setAttribute pero devuelve el Node al que le acabas de insertar el atributo
     * 
     */

    newP.setAttribute("name", "nDiv1");
    newP.setAttribute("id", "idParrafo1");
    newP.setAttribute("class", "cParrafo1");
    newP.setAttribute("kk", "peste");
    console.log(newP);
    console.log(newP.hasAttribute("name"));
    console.log(newP.getAttributeNames());
    newP.setAttribute("style", "color: orange");
    console.log(newP.getAttributeNames());
    newP.removeAttribute("style");
    console.log(newP.getAttributeNames());

    let attr1 = newP.getAttribute("id");
    let attr2 = newP.getAttributeNode("id");
    console.log(attr1);
    console.log(attr2);

    newP.appendChild(document.createTextNode("text of P"));
    newDiv.appendChild(newP);

    /**
     * insertAdjacent: 3 versiones:
     * insertAdjacentElement (insertPosition, HTMLElement) : para insertar un Element
     * insertAdjacentHTML(insertPosition, string) : para insertar código HTML (similar a innerHTML)
     * insertAdjacentText (inserPosition, string) : para insertar texto (similar a textContent)
     * 
     * llevan 2 parámetros:
     * parámetro1: posición donde va insertado el contenido.
     *  beforebegin: el contenido se inserta ANTES de la etiqueta HTML de apertura
     *  afterbegin: el contenido se inserta DENTRO de la etiqueta HTML, antes de su primer hijo
     *  beforeend: el contenido se inserta DENTRO de la etiqueta HTML, después de su último hijo (=appendChild())
     *  afterend: el contenido se inserta DESPUÉS de la etiqueta HTML de cierre
     * parámetro2: el contenido que se inserta
     */
}