"use strict"
{
    /* Realiza un formulario donde se pueda introducir y enviar un DNI con letra. El formulario
    deberá validar si la letra es correcta al:
    a) Perder el foco del campo de texto donde se introduce el DNI.
    b) Enviar el formulario, cancelando el envío si el formato no es correcto. */

    const letrasDNI = [
        'T', 'R', 'W', 'A', 'G', 'M', 'Y', 'F', 'P', 'D', 'X',
        'B', 'N', 'J', 'Z', 'S', 'Q', 'V', 'H', 'L', 'C', 'K', 'E'
    ];

    let dni = "";

    let miH = document.createElement("h1");
    miH.textContent = "Actividad 10";
    document.body.appendChild(miH);

    let miFormulario = document.createElement("form");
    miFormulario.setAttribute("class", "form");
    miFormulario.setAttribute("method", "POST");
    miFormulario.setAttribute("action", "https://formsubmit.co/abaegon551@g.educaand.es");

    let miLabel = document.createElement("label");
    miLabel.setAttribute("for", "idDni");
    miLabel.textContent = "DNI:";

    let miInput = document.createElement("input");
    miInput.setAttribute("type", "text");
    miInput.setAttribute("id", "isDni");
    miInput.setAttribute("name", "nDni");

    let miInput2 = document.createElement("input");
    miInput2.textContent = "Click para enviar";
    miInput2.setAttribute("type", "submit");
    miInput2.setAttribute("id", "idBtnEnviar");
    miInput2.setAttribute("value", "Click para enviar");

    
    miFormulario.appendChild(miLabel);
    miFormulario.appendChild(miInput);
    miFormulario.appendChild(miInput2);
    document.body.appendChild(miFormulario);

    let validarDni = (dni) =>{
        let numero = dni.substring(0, 8);
        let pos = numero%23;
        let letra = dni.charAt(8);
        let isValid = false;

        if(letra.toUpperCase() === letrasDNI[pos]){
            isValid = true;
        }

        return isValid;
    };

    miInput.addEventListener("blur", function(e){
            dni = miInput.value;

        if (!validarDni(dni)) {
            alert("El DNI no es correcto");
        } else {
            alert("El DNI es correcto");
        }
    });

    miFormulario.addEventListener("submit", function(e) {
        dni = miInput.value;

        if (!validarDni(dni)) {
            e.preventDefault();
            alert("No se puede enviar. El DNI no es correcto");
        }
    });
}