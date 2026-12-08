"use strict"

/**
 * Comprueba que el email tenga el formato correcto y se encuentre
 * dentro del listado de servidores válidos, cambiando colores y
 * mostrando alertas perminentes.
 * @param {String} email 
 */
function validarEmail(email) {
    const listadoServidores = ["terra.es", "google.com", "marca.es", "yahoo.es", "gmail.com"];
    const regex = new RegExp(/^[a-z0-9.]{4,}(@)[a-z]{3,}(.)[a-z]{2,3}$/);

    let servidor = email.value.split("@")[1];
    
    if (regex.test(email.value) && listadoServidores.includes(servidor))
        email.setAttribute("style", "color: green;");
    else {
        email.setAttribute("style", "color: red;");
        alert("El correo electrónico no cumple con el formato.");
    }
}

const emailField = document.querySelector("input#emailField");
const submitBtn = document.querySelector("input#submitBtn");
submitBtn.addEventListener("click", (e) => validarEmail(emailField));