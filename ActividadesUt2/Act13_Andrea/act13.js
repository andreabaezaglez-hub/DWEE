"use strict"
{
    /* . Realiza un formulario con dos elementos “select”. Al cambiar el primero, se actualizará
    el segundo. Al enviar el formulario, se comprobará que ambos han sido marcados.

    Cuando no tengan ninguna selección previa, los “select” mostrarán “Select no
    seleccionado”.

    Los valores del primer “select” serán “Alicante”, “Castellón”, “Valencia”.
    Por defecto no habrá ninguno seleccionado.
    
    Los valores del segundo “select” son:
        ● Para Alicante: “Alicante Capital”, “Elche”, “Orihuela”.
        ● Para Castellón: “Castellón Capital”, “Oropesa”, “Vinaroz”.
        ● Para Valencia: “Valencia Capital”, “Torrent”, “Mislata”. (Aquí saldrá por defecto
        seleccionado “Mislata”). */

    let miFormulario = document.querySelector("#idForm");
    let miSelect1 = document.querySelector("#idProvincia");
    let miSelect2 = document.querySelector("#idLocalidad");

    let localidades = {
        Alicante: ["Alicante Capital", "Elche", "Orihuela"],
        Castellón: ["Castellón Capital", "Oropesa", "Vinaroz"],
        Valencia: ["Valencia Capital", "Torrent", "Mislata"]
    };

    
    miSelect1.addEventListener("change", () => {

        miSelect2.innerHTML = '<option value="">Select no seleccionado</option>';

        let provincia = miSelect1.value;

        if (provincia !== "") {

            localidades[provincia].forEach((localidad) => {

                let nuevaOpcion = document.createElement("option");

                nuevaOpcion.value = localidad;
                nuevaOpcion.textContent = localidad;

                miSelect2.append(nuevaOpcion);

            });

            if (provincia === "Valencia") {
                miSelect2.value = "Mislata";
            };
        };
    });

    miFormulario.addEventListener("submit", (evento) => {

        if (miSelect1.value === "" || miSelect2.value === "") {

            evento.preventDefault();

            alert("Debes seleccionar una provincia y una localidad.");

        } else {

            alert("Formulario enviado correctamente.");

        };
    });

}