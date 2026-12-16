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

    async function funcionCookies(){

        let miH2 = document.createElement("h2");

        let usuario = await cookieStore.get("nombreUsuario");

        if (usuario !== null) {

            miH2.textContent = "¡Bienvenido de nuevo, " + usuario.value + "!";
            document.body.append(miH2);

        } else {

            miH2.textContent = "No estás identificado.";
            document.body.append(miH2);

            let nombre = prompt("Introduce tu nombre de usuario:");

            if (nombre !== null && nombre.trim() !== "") {

                // Crear la cookie
                await cookieStore.set({
                    name: "nombreUsuario",
                    value: nombre,
                    expires: Date.now() + (7 * 24 * 60 * 60 * 1000)
                });

                miH2.textContent = "¡Bienvenido de nuevo, " + nombre + "!";
                
            } else {

                miH2.textContent = "No te has identificado.";
            }
        }

        let boton = document.createElement("button");
        boton.textContent = "Eliminar cookie";

        boton.addEventListener("click", async () => {
            await cookieStore.delete("nombreUsuario");
            location.reload();
        });

        document.body.append(boton);
        
    }

    funcionCookies();
}