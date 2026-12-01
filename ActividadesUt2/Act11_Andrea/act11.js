"use strict"
{
    /* 11. Realiza un formulario que pida una dirección de email y la valide antes de enviarla:
    a) Debe validar si el email sigue el formato texto@servidor.loquesea
    b) Además de validar el formato anterior, debe comprobar que servidor.loquesea este
    como servidor admitido en un array de servidores llamado “listaServidores”.
    Dicho array debe ser definido a mano en el código. */

    let listaServidores=["terra.es","google.com","marca.es","yahoo.es"];

    let miTitulo = document.createElement("h1");
    let miFormulario = document.createElement("form");
    let miLabel = document.createElement("label");
    let miInput = document.createElement("input");
    let miInput2 = document.createElement("input");

    miTitulo.textContent = "Actividad 11";
    document.body.appendChild(miTitulo);

    miFormulario.setAttribute("class", "form");
    miFormulario.setAttribute("method", "POST");
    miFormulario.setAttribute("action", "https://formsubmit.co/abaegon551@g.educaand.es");

    miLabel.setAttribute("for", "idEmail");
    miLabel.textContent = "Email:";
    miFormulario.append(miLabel);

    miInput.setAttribute("type", "text");
    miInput.setAttribute("id", "idEmail");
    miInput.setAttribute("name", "nEmail");
    miFormulario.append(miInput);

    miInput2.setAttribute("type", "submit");
    miInput2.setAttribute("id", "idBtnEnviar");
    miInput2.setAttribute("value", "Click para enviar");
    miFormulario.append(miInput2);

    document.body.appendChild(miFormulario);
    

    function validarEmail(email) {
        let isValid = false;

        // /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email)

        let emailTrozos = email.split("@");
        let contador = 0;
        
        if(/^[a-zA-Z0-9._-]+$/.test(emailTrozos[0])){
            contador++;
        }

        if(listaServidores.indexOf(emailTrozos[1]) >= 0){
            contador++;
        }

        if(contador === 2){
            isValid = true;
        }

        if(emailTrozos.length !== 2){
            isValid = false;
        };
        
         return isValid;
    };

    function mostrarError(mensaje) {
        const alerta = document.createElement("p");
        alerta.textContent = mensaje;
        alerta.classList.add("error");
        miFormulario.appendChild(alerta);
        setTimeout(() => {
        alerta.remove();
        }, 3000);
    };

    miFormulario.addEventListener("submit", (evento) =>{
        evento.preventDefault();

        let email = miInput.value;
        
        if(validarEmail(email)){
            miFormulario.submit();
        }else{
            mostrarError("El email no es válido.");
        };
    });
}