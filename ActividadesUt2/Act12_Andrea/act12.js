"use strict"
{
    /*  Realiza un formulario que tenga dos campos de texto. Deberá validar antes de enviarse
    si uno de los campos es un anagrama del otro y enviarse solo si lo es. Se ignorarán
    mayúsculas, minúsculas y espacios */

    function comprobarAnagrama(texto1, texto2) {

        texto1 = texto1.toLowerCase().replaceAll(" ", "");
        texto2 = texto2.toLowerCase().replaceAll(" ", "");

        let palabra1 = texto1.split("").sort().join("");
        let palabra2 = texto2.split("").sort().join("");

        return palabra1 === palabra2;
    }; 

    miFormulario.addEventListener("submit", (evento) => {

        evento.preventDefault();

        let texto1 = miInput1.value;
        let texto2 = miInput2.value;

        if (comprobarAnagrama(texto1, texto2)) {
                miFormulario.submit();
        } else {
            alert("Los textos no son anagramas")
        };

    });
}