"use strict"
{
    // GESTIÓN DEL ÁREA DE COLORES

    // Inicializar array de colores
    const arrayColores = [];
    for (let index = 0; index < 10; index++) {
        const color = `rgb(${Math.floor(Math.random() * 256)}, ${Math.floor(Math.random() * 256)}, ${Math.floor(Math.random() * 256)})`;
        arrayColores.push(color)
    }

    /**
     * Inicializa el componente selector, agregando nodos option
     * por cada valor de color existente en el array, agregando a
     * éstos un evento que cambia el color del cuerpo del HTML.
     */
    const selector = document.createElement("select");
    selector.setAttribute("style", "display: none");

    const optionDefecto = document.createElement("option");
    optionDefecto.textContent = "Selecciona un color";
    optionDefecto.setAttribute("selected", true);
    selector.appendChild(optionDefecto);

    arrayColores.forEach(color => {
        const option = document.createElement("option");
        option.setAttribute("style", `background-color: ${color}`);
        option.textContent = color;
        option.value = color;

        // option.addEventListener("click", (e) => {
        //     document.body.setAttribute("style", `background-color: ${e.target.text}`);
        // })

        selector.appendChild(option);
    });

    selector.addEventListener("change", (e) =>{
        document.body.style.backgroundColor = e.target.value;
    });

    // Busca el div del checkbox y añade al selector tras éste
    const div = document.querySelector("div.colores");
    div.insertAdjacentElement("afterend", selector);

    /**
     * Si el checkbox de colores de ha pulsado, cambia la visibilidad
     * del selector de colores según si se habilita o deshabilita
     */
    const checkboxColores = document.querySelector("input#colores");
    checkboxColores.addEventListener("change", (e) => {
        e.target.checked ? selector.setAttribute("style", "display: block") : selector.setAttribute("style", "display: none");
    })



    // GESTIÓN DE FORMULARIO

    /**
     * Lanza un error en el nodo recibido, mostrando un
     * texto de error según el nombre de aquel recibido.
     * 
     * El aviso de elimina a los 4 segundos, y en caso de
     * existir, no volverá a generar otro error hasta que
     * sea eliminado.
     * @param {Node} nodo 
     */
    function lanzarError(nodo) {
        const SEGUNDOS_PARA_ELIMINACION = 4;

        const nombreCampo = nodo.className.toLowerCase().replace("div", "");

        const p = document.createElement("p");
        p.setAttribute("class", "error");
        p.setAttribute("id", `error_${nombreCampo}`);
        
        let textoError = "";
        if (nodo.className.toLowerCase() !== "divcolores") 
            textoError = `El campo ${nombreCampo} es inválido`;
        else
            textoError = "No has seleccionado al menos dos colores.";
        p.textContent = textoError;
        
        const elementoBusqueda = document.querySelector(`p#error_${nombreCampo}`);
        if (elementoBusqueda === null || !elementoBusqueda.isConnected)
            nodo.insertAdjacentElement("afterend", p);

        setTimeout(() => {
            p.remove();
        }, 1000 * SEGUNDOS_PARA_ELIMINACION);
    }

    const formulario = document.querySelector("form");
    formulario.addEventListener("submit", (e) => {
        e.preventDefault();

        let errorFormulario = false; // Control de error de formulario
        const coloresSeleccionados = []; // Control de colores escogidos

        // Recoge los divs del formulario
        const divUsuario = document.querySelector("div.divUsuario");
        const divMensaje = document.querySelector("div.divMensaje");
        const divColores = document.querySelector("div.divColores");

        /**
         * Recoge los datos del formulario, y por cada dato, 
         * los procesa según los requisitos que se han determinado.
         */
        const datos = new FormData(formulario);
        datos.entries().forEach(elemento => {
            const clave = elemento[0];
            const texto = elemento[1];

            if (clave == "usuario") {
                /**
                 * Si la clave es usuario y es nulo, o su longitud no es entre 2 y 8
                 * carácteres, o si contiene espacios, lanza un error de campo.
                 */

                if (texto === null || (texto.length < 2 || texto.length > 8) || new RegExp(/\s/).test(texto) === true) {
                    lanzarError(divUsuario); 
                    errorFormulario = true;
                }
            } else if (clave == "mensaje") {
                /**
                 * Si la clave es usuario y es nulo, o su longitud no es entre 2 y 8
                 * carácteres, o si contiene espacios, lanza un error de campo.
                 */

                let resultado = texto.match(/\w/g).join('');
                if (texto === null || texto !== resultado) {
                    lanzarError(divMensaje); 
                    errorFormulario = true;
                }
            } else
                coloresSeleccionados.push(texto);
        });

        // Si la cantidad de colores es menor de 2, lanza error
        if (coloresSeleccionados.length < 2) {
            lanzarError(divColores);
            errorFormulario = true;
        }

        errorFormulario ? null : formulario.submit();
    })
}