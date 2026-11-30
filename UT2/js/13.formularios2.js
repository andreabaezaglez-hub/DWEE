"use strict"
{

    let formulario = document.querySelector("#idForm");

    formulario.addEventListener("submit", function (e){
        e.preventDefault();
        const password = document.querySelector("#idPassword");
        let isValidPasswd = true;
        let isValidText = true;
        let isValidEmail = true;
        const text = document.querySelector("#idTexto");
        const email =  document.querySelector("#idEmail");

        // compruebas si está todo ok

            if(!validarContrasena(password.value)){
                mostrarMensajeError ("La contraseña no es válida", password);
                isValidPasswd = false;
            };

            if(!validarTexto(texto)){
                mostrarMensajeError("La longitud debe estar entre 5 y 10", text);
                isValidText = false;
            };

            if(!validarEmail(email)){
                mostrarMensajeError("La dirección de email no es correcta", email);
                isValidEmail = false;
            };



            if(isValidPasswd && isValidText && isValidEmail){
                formulario.submit();
            };

        // si no funciona
            //mensaje de error


        //alert("funciona");
    })


    let validarEmail = (email) => {
        let validarEmail = /^[a-zA-Z][a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    };

    function validarTexto (texto){
        texto.length >= 5 && texto.length <= 10;

    };

    function validarContrasena (passwd) {
        const longitudValida = /^.{4,8}$/.test(passwd);
        const tieneMinuscula = /[a-zñ]/.test(passwd);
        const tieneMayuscula = /[A-ZÑ]/.test(passwd);
        const tineneNumero = /[0-9]/.test(passwd);
        //const tineneNumero = /\d/.test(passwd);
        const tieneCaracterEspecial = /[^a-zA-Z0-9ñÑ\s]/.test(passwd);

        return longitudValida && tieneMinuscula && tieneMayuscula && tineneNumero && tieneCaracterEspecial;
    };

    let mostrarMensajeError = function (mensaje, elemento){
        const alerta = document.createElement("p");
        alerta.classList.add("error");
        alerta.textContent = mensaje;

        elemento.insertAdjacentElement("afterend", alerta);

        setTimeout(() =>{
            alerta.remove();
        }, 5000);
    }
}