
"use strict"
{

    // Check y select de colores

    // Inicializamos el select

    const selector = document.createElement("select");
    selector.setAttribute("style", "display: none");

    const optionDefecto = document.createElement("option");
    optionDefecto.textContent = "Selecciona un color";
    optionDefecto.setAttribute("selected", true);

    selector.appendChild(optionDefecto);

    for (let index = 0; index < 10; index++) {
        const color = `rgb(${Math.floor(Math.random() * 256)}, ${Math.floor(Math.random() * 256)}, ${Math.floor(Math.random() * 256)})`;

        const option = document.createElement("option");

        option.setAttribute("style", `background-color: ${color}`);
        option.textContent = color;
        option.value = color;

        selector.appendChild(option);

    }

    selector.addEventListener("change", (e) => {

        document.body.style.backgroundColor = e.target.value;

    });

    // Busca el div del checkbox y añade el selector tras éste
    const div = document.querySelector(".colores");

    div.insertAdjacentElement("afterend", selector);


    const checkboxColores = document.getElementById("colores");

    checkboxColores.addEventListener("change", (e) => {

        e.target.checked
            ? selector.setAttribute("style", "display: block")
            : selector.setAttribute("style", "display: none");

    });


    // formulario

    function mensajeError(nombreCampo) {

        let div;
        let mensaje;

        if (nombreCampo === "usuario") {
            div = document.querySelector(".divUsuario");
            mensaje = "El campo usuario es inválido";

        } else if (nombreCampo === "mensaje") {
            div = document.querySelector(".divMensaje");
            mensaje = "El campo mensaje es inválido";

        } else if (nombreCampo === "colores") {
            div = document.querySelector(".divColores");
            mensaje = "No has seleccionado al menos dos colores.";
        }

        const elementoBusqueda = document.querySelector(`#error_${nombreCampo}`);

        if (elementoBusqueda === null) {

            const p = document.createElement("p");

            p.setAttribute("class", "error");
            p.setAttribute("id", `error_${nombreCampo}`);
            p.textContent = mensaje;

            div.insertAdjacentElement("afterend", p);

            setTimeout(() => {
                p.remove();
            }, 3000);

        }

    }

    const formulario = document.querySelector("form");

    formulario.addEventListener("submit", (e) => {

        e.preventDefault();

        let errorFormulario = false;

        const divUsuario = document.querySelector(".divUsuario");
        const divMensaje = document.querySelector(".divMensaje");
        const divColores = document.querySelector(".divColores");

        const usuario = formulario.usuario.value;
        const mensaje = formulario.mensaje.value;

        // validación de usuario

        if (usuario.length < 2 || usuario.length > 8 || new RegExp(/\s/).test(usuario)) {

            mensajeError("usuario");
            errorFormulario = true;

        }


        // validación de mensaje

        if (!/^[a-zA-Z0-9_-? ]+$/.test(mensaje)) {

            mensajeError("mensaje");
            errorFormulario = true;

        }


        // validación de colores

        const coloresSeleccionados = document.getElementsByName("color_preferido");

        let contador = 0;

        for (let i = 0; i < coloresSeleccionados.length; i++) {

            if (coloresSeleccionados[i].checked) {
                contador++;
            }

        }

        if (contador < 2) {
            mensajeError("colores");
            errorFormulario = true;
        }

        errorFormulario ? null : formulario.submit();

    });

}