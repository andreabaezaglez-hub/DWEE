"use strict"

const TAMANO_TABLA = 10;

const tabla = document.createElement("table");
tabla.style = "margin: 10px; border: 5px solid red; padding: 5px";
document.body.append(tabla);

let contador = 1;
for (let index = 0; index < TAMANO_TABLA; index++) {
    const fila = document.createElement("tr");
    fila.style = "text-align: center";

    for (let index = 0; index < TAMANO_TABLA; index++) {
        const elemento = document.createElement("td");
        elemento.textContent = contador
        fila.append(elemento);
    
        contador++;
    }

    tabla.append(fila);
}

/**
 * Comprueba que cada celda contenga un número primo. 
 * En caso de ser así, las marca en negrita y amarillo.
 */
function calcularNumPrimo() {
    const filas = tabla.querySelectorAll("tr");

    filas.forEach(fila => {
        const elementos = fila.querySelectorAll("td");

        elementos.forEach(elemento => {
            let esNumeroPrimo = true;
            let elemNumber = Number(elemento.textContent);
            for (let i = 2; i <= Math.sqrt(elemNumber); i++) {
                if (elemNumber % i === 0) 
                    esNumeroPrimo = false;
            }

            if (esNumeroPrimo)
                elemento.style = "background-color: yellow; font-weight: bold";
        });
    });
}

/** Elimina el atributo de todas las celdas existentes. */
function restablecerCeldas() {
    const filas = tabla.querySelectorAll("tr");

    filas.forEach(fila => {
        const elementos = fila.querySelectorAll("td");

        elementos.forEach(elemento => {
            elemento.removeAttribute("style");
        });
    });
}