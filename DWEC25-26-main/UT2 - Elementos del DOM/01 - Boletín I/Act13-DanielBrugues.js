"use strict"

const localidades = {
    "Alicante": ["Alicante Capital;nodefault", "Elche;nodefault", "Orihuela;nodefault"],
    "Castellón": ["Castellón Capital;nodefault", "Oropesa;nodefault", "Vinaroz;nodefault"],
    "Valencia": ["Valencia Capital;nodefault", "Torrent;nodefault", "Mislata;default"]
};

function eliminarNodoDefecto(contenedor) {
    const selectDefecto = contenedor.querySelector('option[value="null"]');
    if (selectDefecto !== null)
        contenedor.removeChild(selectDefecto);
}

// ------

const selectorDefectoBase = document.createElement("option");
selectorDefectoBase.setAttribute("value", "null");
selectorDefectoBase.setAttribute("selected", "");
selectorDefectoBase.textContent = "Select no seleccionado"

const selectProvincia = document.querySelector("select#provincias");
const selectLocalidades = document.querySelector("select#localidades")

selectProvincia.prepend(selectorDefectoBase);
selectProvincia.addEventListener("change", (e) => {
    // Elimina la selección por defecto al seleccionar un valor, si existe
    eliminarNodoDefecto(selectProvincia);

    /**
     * Limpia el HTML interno del selector de las localidades,
     * e inserta el selector por defecto como primer nodo
     */
    selectLocalidades.innerHTML = "";
    selectLocalidades.appendChild(selectorDefectoBase);

    /**
     * Por cada valor de localidad registrado en la tabla, separa el nombre de la localidad
     * de su atributo. Tras ello, crea un elemento "option" con ID y valores, además de
     * establecer la propiedad "select" (defecto) si la localidad lo poseía en su parámetro.
     * En caso de que lo tuviese, elimina el selector por defecto preexistente.
     * 
     * Tras ello, se añade a dicho "option" a la lista, y la lista elimina su atributo "disabled"
     */
    localidades[e.target.value].forEach(localidad => {
        const valoresLocalidad = localidad.split(";")

        const option = document.createElement("option");
        option.setAttribute("id", valoresLocalidad[0]);
        option.setAttribute("value", valoresLocalidad[0]);
        option.textContent = valoresLocalidad[0];
        
        if (valoresLocalidad[1] === "default") {
            option.setAttribute("selected", "");
            eliminarNodoDefecto(selectLocalidades);
        }

        if (selectLocalidades.hasAttribute("disabled"));
            selectLocalidades.removeAttribute("disabled");
        
        selectLocalidades.appendChild(option);
    });
});

selectLocalidades.addEventListener("change", (e) => {
    eliminarNodoDefecto(selectLocalidades);
});