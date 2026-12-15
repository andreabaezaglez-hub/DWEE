// EJERCICIO PARA HACER EN CLASE
/**
 ** Usando una cookie llamada nombreUsuario, al cargar la página, verificar:
 * - si la cookie no existe:
 *    - Indicarle al usuario que no está identificado.
 *    - Mostrarle un prompt para que introduzca su nombre de usuario.
 *    - Controlar si deja el prompt en blanco y hace click en cancelar.
 * - si la cookie ya existe:
 *    - Saludar al usuario escribiendo en el DOM: ¡Bienvenido de nuevo, nombreUsuario!
 * 
 * NOTA: excepto el prompt para pedirle los datos al usuario, todo debe escribirse en el DOM
 *  usando los elementos HTML que creas necesarios.
 * NOTA2: luego, eliminar la cookie mediante un botón en el DOM y recargar la página para probar.
 */

    
"use strict";

{
    // let miH2 = document.createElement("h2");

    // // Comprobar si existe la cookie
    // let usuario = await cookieStore.get("nombreUsuario");

    // if (usuario !== null) {

    //     // La cookie existe
    //     miH2.textContent = "¡Bienvenido de nuevo, " + usuario.value + "!";
    //     document.body.append(miH2);

    // } else {

    //     // La cookie no existe
    //     miH2.textContent = "No estás identificado.";
    //     document.body.append(miH2);

    //     // Pedir el nombre al usuario
    //     let nombre = prompt("Introduce tu nombre de usuario:");

    //     if (nombre !== null && nombre.trim() !== "") {

    //         // Crear la cookie
    //         await cookieStore.set({
    //             name: "nombreUsuario",
    //             value: nombre,
    //             expires: Date.now() + (7 * 24 * 60 * 60 * 1000)
    //         });

    //         miH2.textContent = "¡Bienvenido de nuevo, " + nombre + "!";
            
    //     } else {

    //         miH2.textContent = "No te has identificado.";
    //     }
    // }

    // // Botón para eliminar la cookie
    // let boton = document.createElement("button");
    // boton.textContent = "Eliminar cookie y recargar";

    // boton.addEventListener("click", async () => {
    //     await cookieStore.delete("nombreUsuario");
    //     location.reload();
    // });

    // document.body.append(boton);


    let miH2 = document.createElement("h2");

    // Comprobar si existe el usuario en localStorage
    let usuario = localStorage.getItem("nombreUsuario");

    if (usuario !== null) {

        // El usuario ya está identificado
        miH2.textContent = "¡Bienvenido de nuevo, " + usuario + "!";

    } else {

        // El usuario no está identificado
        miH2.textContent = "No estás identificado.";

        // Pedir el nombre al usuario
        let nombre = prompt("Introduce tu nombre de usuario:");

        if (nombre !== null && nombre.trim() !== "") {

            // Guardar el nombre en localStorage
            localStorage.setItem("nombreUsuario", nombre);

            miH2.textContent = "¡Bienvenido de nuevo, " + nombre + "!";

        } else {

            miH2.textContent = "No te has identificado.";
        }
    }

    // Mostrar el mensaje en el DOM
    document.body.append(miH2);

    // Crear botón para eliminar el usuario
    let boton = document.createElement("button");
    boton.textContent = "Eliminar usuario y recargar";

    boton.addEventListener("click", () => {

        // Eliminar el usuario de localStorage
        localStorage.removeItem("nombreUsuario");

        // Recargar la página
        location.reload();
    });

    document.body.append(boton);
}