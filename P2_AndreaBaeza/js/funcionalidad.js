"use strict"
{
    /* 1. Las siguientes verificaciones se realizarán al perder el foco del campo del
    formulario:
    a. El campo Nombre y apellidos no puede tener números ni estar vacío. [2p]
    b. El campo Fecha de nacimiento debe ser anterior a 2010 y no estar vacío.
    [2p] */


    let campoNombre = document.querySelector(".nombreApellidos");
    let divNombre = document.querySelector(".divNombre");
    let campoFecha = document.querySelector(".fecha");
    let campoMensaje = document.querySelector(".textarea");
    let mensajeError = "";
    let elementoMensaje = document.createElement("p");
    let exprNum = new RegExp(/[^0-9]/);


    campoNombre.addEventListener("blur", (e) => {
        validarNombre();
    });

    /*2. Las siguientes verificaciones se realizarán al intentar enviar el formulario:
    a. Todas las anteriores (1.a y 1.b). [0,5p cada una]
    b. El campo email tiene que contener un email válido. [1p]
    c. Tienes que haber seleccionado algún sexo. [0,5p]
    d. Al menos debes marcar dos aficiones [0,5p]
    e. Al menos debes elegir una ciudad que no sea la primera (Almería). [0,5p]
    f. El mensaje debe tener al menos 2 palabras y una longitud mínima de 10
    caracteres [1p]*/

    let formulario = document.querySelector(".formulario");
    let email = document.querySelector(".correo");
    let divCorreo = document.querySelector(".divCorreo");
    let divRadio = document.querySelector(".divRadio");
    let radioSexo = document.getElementsByName("nsexo");
    let numSexos = 0;
    let divAficiones = document.querySelector(".divAficiones");
    let aficiones = document.getElementsByName("aficiones");
    let numAficiones = 0;
    let divCiudades = document.querySelector(".divCiudades");
    let ciudades = document.querySelector(".ciudadesLista");



    formulario.addEventListener("submit", (e) => {
        e.preventDefault();

        validarNombre();
        validarEmail();
        validarSexos();
        validarAficiones();
        validarCiudad();

        if (validarNombre() &&
            validarEmail() &&
            validarSexos() &&
            validarAficiones() && validarCiudad()) {
            e.submit();
        }

    });

    /*Los mensajes de error de las verificaciones durarán 4 segundos y estarán
    debajo del campo en cuestión con un formato proporcionado por una clase
    CSS (color rojo y doble tamaño). [1,5p] */


    function validarNombre() {
        if (campoNombre.value === "") {
            mensajeError = "El campo nombre y apellidos no puede estar vacío";
            elementoMensaje.textContent = mensajeError;
            elementoMensaje.style.color = "red";
            divNombre.insertAdjacentElement("beforeend", elementoMensaje);

        } else if (exprNum.test(campoNombre.value)) {
            mensajeError = "El campo nombre y apellidos no puede contener números";
            elementoMensaje.textContent = mensajeError;
            elementoMensaje.style.color = "red";
            divNombre.insertAdjacentElement("beforeend", elementoMensaje);
        };
    };


    function validarEmail() {
        if (/^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email.value) === false) {
            mensajeError = "El email no tiene una estructura válida";
            elementoMensaje.textContent = mensajeError;
            elementoMensaje.style.color = "red";
            divCorreo.insertAdjacentElement("beforeend", elementoMensaje);
        };
    };

    function validarSexos() {
        radioSexo.forEach(elemento => {
            if (elemento.checked === true) {
                numSexos++;
            };
        });

        if (numSexos < 1) {
            mensajeError = "El campo sexo no puede quedar vacío";
            elementoMensaje.textContent = mensajeError;
            elementoMensaje.style.color = "red";
            divRadio.insertAdjacentElement("beforeend", elementoMensaje);
        };
    };

    let validarAficiones = () => {
        aficiones.forEach(elemento => {
            if (elemento.checked === true) {
                numAficiones++;
            };
        });

        if (numAficiones < 2) {
            mensajeError = "Debes marcar dos o más aficiones";
            elementoMensaje.textContent = mensajeError;
            elementoMensaje.style.color = "red";
            divAficiones.insertAdjacentElement("beforeend", elementoMensaje);
        };
    };

    function validarCiudad() {
        ciudades.forEach(elemento => {
            if (elemento.selectedIndex === 1) {
                mensajeError = "Debes seleccionar una ciudad válida";
                elementoMensaje.textContent = mensajeError;
                elementoMensaje.style.color = "red";
                divCiudades.insertAdjacentElement("beforeend", elementoMensaje);
            };
        });
    };
}