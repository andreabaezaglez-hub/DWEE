"use strict"
{
    /*  Realiza un formulario que tenga dos campos de texto. Deberá validar antes de enviarse
    si uno de los campos es un anagrama del otro y enviarse solo si lo es. Se ignorarán
    mayúsculas, minúsculas y espacios */

    let miFormulario = document.querySelector("#idForm");
    let miInput1 = document.querySelector("#idPalabra1");
    let miInput2 = document.querySelector("#idPalabra2");

    function comprobarAnagrama(texto1, texto2) {

        texto1 = texto1.toLowerCase().replaceAll(" ", "");
        texto2 = texto2.toLowerCase().replaceAll(" ", "");

        let palabra1 = texto1.split("").sort().join("");
        let palabra2 = texto2.split("").sort().join("");

        return palabra1 === palabra2;
    }; 



    miInput2.addEventListener("blur", (evento) => {

        let texto1 = miInput1.value;
        let texto2 = miInput2.value;

        if (comprobarAnagrama(texto1, texto2)) {
            alert("Los textos son anagramas.");
        } else {
            alert("Los textos no son anagramas")
        };

    });

    miFormulario.addEventListener("submit", (evento) => {

        let texto1 = miInput1.value.trim();
        let texto2 = miInput2.value.trim();

        if (texto1 === "" || texto2 === "") {
            evento.preventDefault();
            alert("Debes rellenar los dos campos.");
        }

        // Comprobamos si son anagramas
        else if (!comprobarAnagrama(texto1, texto2)) {
            evento.preventDefault();
            alert("Los textos no son anagramas.");
        }

        else {
            alert("Los textos son anagramas. Formulario enviado.");
        }

    });
}