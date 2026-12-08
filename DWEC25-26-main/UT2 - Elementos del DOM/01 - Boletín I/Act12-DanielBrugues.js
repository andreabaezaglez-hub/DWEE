"use strict"

/**
 * Comprueba que las dos cadenas sean anagramas, reemplazando espacios,
 * estableciendolos a minúscula y ordenando sus letras alfabéticamente.
 * Mostrará las alertas pertinentes con su resultado.
 * @param {String} textoUno 
 * @param {String} textoDos 
 */
function comprobarAnagramas(textoUno, textoDos) {
    let esAnagrama = false;

    textoUno = textoUno.replace(/\s/g, '').toLowerCase();
    textoDos = textoDos.replace(/\s/g, '').toLowerCase();

    if (textoUno.length === textoDos.length) {
        textoUno = textoUno.split('').sort().join('');
        textoDos = textoDos.split('').sort().join('');

        esAnagrama = textoUno === textoDos;
    }

    esAnagrama ? alert('¡Son anagramas!') : alert('¡No son anagramas!');
}

const txtOne = document.querySelector("input#txtOne");
const txtTwo = document.querySelector("input#txtTwo");
const submitBtn = document.querySelector("input#submitBtn");
submitBtn.addEventListener("click", (e) => comprobarAnagramas(txtOne.value, txtTwo.value));