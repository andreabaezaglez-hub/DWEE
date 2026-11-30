"use strict"
{
    let formulario = document.querySelector("#idFormulario");
    let datos = new FormData(formulario);
    console.log(datos.get("nombre"));

    for(let campo of datos.values()){
        console.log(campo);
    };

    for(let campo of datos.entries()){
        console.log(campo);
    };

    for(let campo of datos.keys()){
        console.log(campo);
    };

    console.log(Array.from(datos.values())[1]);

    formulario.addEventListener("submit", (e) =>{
        let isValidEdad = true;
        let datos = new FormData(formulario);
        
        if(!validarEdad(datos.get("edad"))){
                e.preventDefault();
                mostrarMensajeError("La edad tiene que ser par", )
        };
    });

    let validarEdad = function(edad){
        return edad%2===0;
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